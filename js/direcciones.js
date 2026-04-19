function getAllDirecciones() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/Direcciones', true);
        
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

function getDireccionById(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/Direcciones/' + id, true);
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(JSON.parse(xhr.responseText));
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

function createDireccion(direccion) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/Direcciones', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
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
        
        xhr.send(JSON.stringify(direccion));
    });
}

function updateDireccion(id, direccion) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('PUT', API_URL + 'api/v1/Direcciones/' + id, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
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
        
        xhr.send(JSON.stringify(direccion));
    });
}

function deleteDireccion(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', API_URL + 'api/v1/Direcciones/' + id, true);
        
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

function loadPerfilesSelect() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/PerfilesUsuarios/All', true);
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(JSON.parse(xhr.responseText));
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

function init() {
    loadPerfilesSelect()
        .then(function(perfiles) {
            var select = document.getElementById('idPerfilUsuario');
            select.innerHTML = '<option value="">-- Seleccionar --</option>';
            perfiles.forEach(function(p) {
                var option = document.createElement('option');
                option.value = p.Id;
                option.textContent = p.Nombre + ' ' + p.ApellidoPaterno + ' (' + p.Id + ')';
                select.appendChild(option);
            });
        })
        .catch(function(error) {
            console.error('Error cargar perfiles: ' + error);
        });
    
    loadDirecciones();
}

var allDirecciones = [];

function renderDirecciones(direcciones) {
    var tbody = document.getElementById('tbodyDirecciones');
    tbody.innerHTML = '';
    
    if (direcciones.length === 0) {
        document.getElementById('loading').textContent = 'No hay direcciones registradas';
        document.getElementById('tablaDirecciones').style.display = 'none';
        return;
    }
    
    direcciones.forEach(function(dir) {
        var perfNombre = dir.PerfilUsuarioDto ? dir.PerfilUsuarioDto.Nombre + ' ' + dir.PerfilUsuarioDto.ApellidoPaterno : 'ID: ' + dir.IdPerfilUsuario;
        
        var row = '<tr>' +
            '<td>' + dir.Id + '</td>' +
            '<td>' + (dir.Calle || '-') + '</td>' +
            '<td>' + (dir.Colonia || '-') + '</td>' +
            '<td>' + (dir.NumInterior || '-') + '</td>' +
            '<td>' + (dir.NumExterior || '-') + '</td>' +
            '<td>' + (dir.Municipio || '-') + '</td>' +
            '<td>' + perfNombre + '</td>' +
            '<td>' +
            '<button class="btn-action btn-edit" onclick="editDireccion(' + dir.Id + ')">Editar</button>' +
            '<button class="btn-action btn-delete" onclick="deleteDireccionHandler(' + dir.Id + ')">Eliminar</button>' +
            '</td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tablaDirecciones').style.display = 'table';
}

function filtrar_direcciones() {
    var texto = document.getElementById('buscador').value.toLowerCase();
    
    if (!texto) {
        renderDirecciones(allDirecciones);
        return;
    }
    
    var filtrados = allDirecciones.filter(function(dir) {
        var municipio = (dir.Municipio || '').toLowerCase();
        var colonia = (dir.Colonia || '').toLowerCase();
        var calle = (dir.Calle || '').toLowerCase();
        
        return colonia.indexOf(texto) !== -1 || 
               municipio.indexOf(texto) !== -1 ||
               calle.indexOf(texto) !== -1;
    });
    
    renderDirecciones(filtrados);
}

function loadDirecciones() {
    getAllDirecciones()
        .then(function(direcciones) {
            allDirecciones = direcciones;
            renderDirecciones(direcciones);
        })
        .catch(function(error) {
            document.getElementById('loading').textContent = 'Error: ' + error;
        });
}

function showModal() {
    document.getElementById('direccionForm').reset();
    document.getElementById('direccionId').value = '';
    document.getElementById('modalTitle').textContent = 'Nueva Dirección';
    document.getElementById('direccionModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('direccionModal').style.display = 'none';
}

function editDireccion(id) {
    getDireccionById(id)
        .then(function(dir) {
            document.getElementById('direccionId').value = dir.Id;
            document.getElementById('calle').value = dir.Calle || '';
            document.getElementById('colonia').value = dir.Colonia || '';
            document.getElementById('numInterior').value = dir.NumInterior || '';
            document.getElementById('numExterior').value = dir.NumExterior || '';
            document.getElementById('municipio').value = dir.Municipio || '';
            document.getElementById('idPerfilUsuario').value = dir.IdPerfilUsuario || '';
            document.getElementById('idPerfilUsuario').disabled = true;
            
            document.getElementById('modalTitle').textContent = 'Editar Dirección';
            document.getElementById('direccionModal').style.display = 'flex';
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

function deleteDireccionHandler(id) {
    if (!confirm('¿Eliminar esta dirección?')) {
        return;
    }
    
    deleteDireccion(id)
        .then(function() {
            loadDirecciones();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

document.getElementById('direccionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var id = document.getElementById('direccionId').value;
    var direccion = {
        Calle: document.getElementById('calle').value,
        Colonia: document.getElementById('colonia').value,
        NumInterior: document.getElementById('numInterior').value,
        NumExterior: document.getElementById('numExterior').value,
        Municipio: document.getElementById('municipio').value,
        IdPerfilUsuario: parseInt(document.getElementById('idPerfilUsuario').value)
    };
    
    var promise = id ? updateDireccion(id, direccion) : createDireccion(direccion);
    
    promise
        .then(function() {
            closeModal();
            loadDirecciones();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
});

document.addEventListener('DOMContentLoaded', init);