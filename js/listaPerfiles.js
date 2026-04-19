function formatDate(date) {
    if (!date) return '-';
    var d = new Date(date);
    return d.toLocaleDateString('es-MX');
}

function getAllPerfiles() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/PerfilesUsuarios/All', true);
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(JSON.parse(xhr.responseText));
            } else {
                reject('Error ' + xhr.status + ': ' + xhr.responseText);
            }
        };
        
        xhr.onerror = function() {
            reject('Error de conexión');
        };
        
        xhr.send();
    });
}

function deletePerfil(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', API_URL + 'api/v1/PerfilesUsuarios/' + id, true);
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(true);
            } else {
                reject(xhr.statusText);
            }
        };
        
        xhr.onerror = function() {
            reject('Error de conexión');
        };
        
        xhr.send();
    });
}

var allPerfiles = [];

function renderPerfiles(perfiles) {
    var tbody = document.getElementById('tbodyPerfiles');
    tbody.innerHTML = '';
    
    if (perfiles.length === 0) {
        document.getElementById('loading').textContent = 'No hay perfiles registrados';
        document.getElementById('tablaPerfiles').style.display = 'none';
        return;
    }
    
    perfiles.forEach(function(perfil) {
        var direccion = perfil.DireccionDtos && perfil.DireccionDtos.length > 0 
            ? perfil.DireccionDtos[0].Calle + ', ' + perfil.DireccionDtos[0].Colonia 
            : '-';
        
        var telefono = perfil.TelefonosDtos && perfil.TelefonosDtos.length > 0
            ? perfil.TelefonosDtos[0].Celular || perfil.TelefonosDtos[0].Casa || perfil.TelefonosDtos[0].Oficina
            : '-';
        
        var row = '<tr>' +
            '<td>' + (perfil.Nombre || '-') + '</td>' +
            '<td>' + (perfil.ApellidoPaterno || '-') + '</td>' +
            '<td>' + (perfil.ApellidoMaterno || '-') + '</td>' +
            '<td>' + (perfil.Rfc || '-') + '</td>' +
            '<td class="cumpleaños">' + formatDate(perfil.FechaNacimiento) + '</td>' +
            '<td>' + direccion + '</td>' +
            '<td>' + telefono + '</td>' +
            '<td>' +
            '<button class="btn-action btn-view" onclick="verPerfil(' + perfil.Id + ')">Ver</button>' +
            (canEdit() ? '<button class="btn-action btn-edit" onclick="editarPerfil(' + perfil.Id + ')">Editar</button>' : '') +
            (canEdit() ? '<button class="btn-action btn-delete" onclick="eliminarPerfil(' + perfil.Id + ')">Eliminar</button>' : '') +
            '</td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tablaPerfiles').style.display = 'table';
}

function filtrar_perfiles() {
    var texto = document.getElementById('buscador').value.toLowerCase();
    
    if (!texto) {
        renderPerfiles(allPerfiles);
        return;
    }
    
    var filtrados = allPerfiles.filter(function(perfil) {
        var nombre = (perfil.Nombre || '').toLowerCase();
        var apeP = (perfil.ApellidoPaterno || '').toLowerCase();
        var apeM = (perfil.ApellidoMaterno || '').toLowerCase();
        var rfc = (perfil.Rfc || '').toLowerCase();
        
        return nombre.indexOf(texto) !== -1 || 
               apeP.indexOf(texto) !== -1 || 
               apeM.indexOf(texto) !== -1 || 
               rfc.indexOf(texto) !== -1;
    });
    
    renderPerfiles(filtrados);
}

function init() {
    getAllPerfiles()
        .then(function(perfiles) {
            perfiles.sort(function(a, b) {
                return new Date(a.FechaNacimiento) - new Date(b.FechaNacimiento);
            });
            
            allPerfiles = perfiles;
            renderPerfiles(perfiles);
        })
        .catch(function(error) {
            document.getElementById('loading').textContent = 'Error al cargar perfiles: ' + error;
        });
}

function verPerfil(id) {
    window.location.href = 'PerfilUsuario.html?id=' + id + '&view=true';
}

function editarPerfil(id) {
    window.location.href = 'PerfilUsuario.html?id=' + id;
}

function eliminarPerfil(id) {
    if (!confirm('¿Está seguro de eliminar este perfil junto con sus direcciones y teléfonos?')) {
        return;
    }
    
    deletePerfil(id)
        .then(function() {
            alert('Perfil eliminado correctamente');
            init();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

document.addEventListener('DOMContentLoaded', init);