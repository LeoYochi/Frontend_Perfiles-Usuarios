function getAllRoles() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/roles', true);
        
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

function getRolByName(valor) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/roles/nombre/' + valor, true);
        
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

function createRol(rol) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/roles', true);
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
        
        xhr.send(JSON.stringify(rol));
    });
}

function updateRol(id, rol) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('PUT', API_URL + 'api/roles/' + id, true);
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
        
        xhr.send(JSON.stringify(rol));
    });
}

function deleteRol(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', API_URL + 'api/roles/' + id, true);
        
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

function init() {
    var user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        window.location.href = 'Login.html';
        return;
    }
    
    loadRoles();
}

var allRoles = [];

function loadRoles() {
    getAllRoles()
        .then(function(roles) {
            allRoles = roles;
            renderRoles(roles);
        })
        .catch(function(error) {
            document.getElementById('loading').textContent = 'Error: ' + error;
        });
}

function filterRoles() {
    var searchTerm = document.getElementById('searchRol').value.toLowerCase();
    var filteredRoles = allRoles.filter(function(rol) {
        var valor = (rol.StrValor || '').toLowerCase();
        var descripcion = (rol.StrDescripcion || '').toLowerCase();
        return valor.indexOf(searchTerm) !== -1 || descripcion.indexOf(searchTerm) !== -1;
    });
    renderRoles(filteredRoles);
}

function renderRoles(roles) {
    var tbody = document.getElementById('tbodyRoles');
    tbody.innerHTML = '';
    
    if (roles.length === 0) {
        document.getElementById('loading').textContent = 'No hay roles registrados';
        return;
    }
    
    roles.forEach(function(rol) {
        var row = '<tr>' +
            '<td>' + rol.Id + '</td>' +
            '<td>' + (rol.StrValor || '-') + '</td>' +
            '<td>' + (rol.StrDescripcion || '-') + '</td>' +
            '<td>' +
            '<button class="btn-action btn-edit" onclick="editRol(' + rol.Id + ')">Editar</button>' +
            '<button class="btn-action btn-delete" onclick="deleteRolHandler(' + rol.Id + ')">Eliminar</button>' +
            '</td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tablaRoles').style.display = 'table';
}

function showModal() {
    document.getElementById('rolForm').reset();
    document.getElementById('rolId').value = '';
    document.getElementById('modalTitle').textContent = 'Nuevo Rol';
    document.getElementById('rolModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('rolModal').style.display = 'none';
}

function editRol(id) {
    getAllRoles()
        .then(function(roles) {
            var rol = null;
            for (var i = 0; i < roles.length; i++) {
                if (roles[i].Id === id) {
                    rol = roles[i];
                    break;
                }
            }
            
            if (rol) {
                document.getElementById('rolId').value = rol.Id;
                document.getElementById('strValor').value = rol.StrValor || '';
                document.getElementById('strDescripcion').value = rol.StrDescripcion || '';
                
                document.getElementById('modalTitle').textContent = 'Editar Rol';
                document.getElementById('rolModal').style.display = 'flex';
            }
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

function deleteRolHandler(id) {
    if (!confirm('¿Eliminar este rol?')) {
        return;
    }
    
    deleteRol(id)
        .then(function() {
            loadRoles();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

document.getElementById('rolForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var id = document.getElementById('rolId').value;
    var rol = {
        StrValor: document.getElementById('strValor').value,
        StrDescripcion: document.getElementById('strDescripcion').value
    };
    
    var promise = id ? updateRol(id, rol) : createRol(rol);
    
    promise
        .then(function() {
            closeModal();
            loadRoles();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
});

document.addEventListener('DOMContentLoaded', init);