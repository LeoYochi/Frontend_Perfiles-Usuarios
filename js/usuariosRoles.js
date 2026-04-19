var allRoles = [];
var allUsuarios = [];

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

function getAllUsuarios() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/Usuarios', true);
        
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

function getAllUsuarioRoles() {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/UsuarioRoles', true);
        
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

function createUsuario(usuario) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/Usuarios', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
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
        
        xhr.send(JSON.stringify(usuario));
    });
}

function updateUsuario(id, usuario) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('PUT', API_URL + 'api/v1/Usuarios/' + id, true);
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
        
        xhr.send(JSON.stringify(usuario));
    });
}

function deleteUsuario(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', API_URL + 'api/v1/Usuarios/' + id, true);
        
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

function getUsuarioRoles(idUsuario) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/UsuarioRoles/usuario/' + idUsuario, true);
        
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

function deleteUsuarioRol(idUsuario, idRol) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('DELETE', API_URL + 'api/v1/UsuarioRoles/usuario/' + idUsuario + '/rol/' + idRol, true);
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(true);
            } else if (xhr.status === 400) {
                reject('No se puede eliminar el último rol');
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

function createUsuarioRol(usuarioRol) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/UsuarioRoles', true);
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
        
        xhr.send(JSON.stringify(usuarioRol));
    });
}

function addUsuarioRol(usuarioRol) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/UsuarioRoles', true);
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
        
        xhr.send(JSON.stringify(usuarioRol));
    });
}

function init() {
    var user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        window.location.href = 'Login.html';
        return;
    }
    
    loadRoles();
    loadUsuarios();
}

function loadRoles() {
    getAllRoles()
        .then(function(roles) {
            allRoles = roles;
            
            var rolesList = document.getElementById('rolesList');
            rolesList.innerHTML = '';
            
            roles.forEach(function(rol) {
                var label = document.createElement('label');
                label.className = 'role-checkbox';
                label.innerHTML = '<input type="checkbox" value="' + rol.Id + '">' +
                    '<span>' + rol.StrValor + ' - ' + rol.StrDescripcion + '</span>';
                rolesList.appendChild(label);
            });
        })
        .catch(function(error) {
            console.error('Error:', error);
        });
}

function loadUsuarios() {
    getAllUsuarios()
        .then(function(usuarios) {
            allUsuarios = usuarios;
            
            return getAllUsuarioRoles();
        })
        .then(function(allUsuarioRoles) {
            renderUsuarios(allUsuarios, allUsuarioRoles);
        })
        .catch(function(error) {
            document.getElementById('loadingUsuarios').textContent = 'Error: ' + error;
        });
}

function filterUsuarios() {
    var searchTerm = document.getElementById('searchUsuarios').value.toLowerCase();
    
    getAllUsuarioRoles()
        .then(function(allUsuarioRoles) {
            var filteredUsuarios = allUsuarios.filter(function(usuario) {
                return usuario.Username.toLowerCase().indexOf(searchTerm) !== -1;
            });
            renderUsuarios(filteredUsuarios, allUsuarioRoles);
        });
}

function renderUsuarios(usuarios, allUsuarioRoles) {
    var tbody = document.getElementById('tbodyUsuarios');
    tbody.innerHTML = '';
    
    if (usuarios.length === 0) {
        document.getElementById('loadingUsuarios').textContent = 'No hay usuarios registrados';
        return;
    }
    
    usuarios.forEach(function(usuario) {
        var usuarioRoles = allUsuarioRoles.filter(function(ur) {
            return ur.IdUsuario === usuario.Id;
        });
        var rolesNames = usuarioRoles.map(function(ur) {
            return ur.StrRol;
        }).join(', ');
        
        var row = '<tr>' +
            '<td>' + usuario.Id + '</td>' +
            '<td>' + usuario.Username + '</td>' +
            '<td>' + (usuario.Suspendido ? 'Sí' : 'No') + '</td>' +
            '<td>' + (rolesNames || '-') + '</td>' +
            '<td>' +
            '<button class="btn-action btn-edit" onclick="editUsuario(' + usuario.Id + ')">Editar</button>' +
            '<button class="btn-action btn-delete" onclick="deleteUsuarioHandler(' + usuario.Id + ')">Eliminar</button>' +
            '</td>' +
            '</tr>';
        tbody.innerHTML += row;
    });
    
    document.getElementById('loadingUsuarios').style.display = 'none';
    document.getElementById('tablaUsuarios').style.display = 'table';
}

document.getElementById('usuarioForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
    
    var selectedRoles = [];
    var checkboxes = document.querySelectorAll('#rolesList input:checked');
    for (var i = 0; i < checkboxes.length; i++) {
        selectedRoles.push(parseInt(checkboxes[i].value));
    }
    
    if (selectedRoles.length === 0) {
        alert('Debe seleccionar al menos un rol');
        return;
    }
    
    var usuarioDto = {
        Username: username,
        Password: password
    };
    
    createUsuario(usuarioDto)
        .then(function(usuarioId) {
            var promises = [];
            selectedRoles.forEach(function(rolId) {
                promises.push(createUsuarioRol({
                    IdUsuario: usuarioId,
                    IdRol: rolId
                }));
            });
            
            return Promise.all(promises);
        })
        .then(function() {
            alert('Usuario creado con roles correctamente');
            resetForm();
            loadUsuarios();
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
});

function editUsuario(id) {
    var usuario = null;
    for (var i = 0; i < allUsuarios.length; i++) {
        if (allUsuarios[i].Id === id) {
            usuario = allUsuarios[i];
            break;
        }
    }
    
    if (!usuario) return;
    
    document.getElementById('editUsuarioId').value = usuario.Id;
    document.getElementById('editUsername').value = usuario.Username;
    document.getElementById('editSuspendido').value = usuario.Suspendido ? 'true' : 'false';
    
    var editAddRol = document.getElementById('editAddRol');
    editAddRol.innerHTML = '<option value="">-- Seleccionar --</option>';
    allRoles.forEach(function(rol) {
        var option = document.createElement('option');
        option.value = rol.Id;
        option.textContent = rol.StrValor + ' - ' + rol.StrDescripcion;
        editAddRol.appendChild(option);
    });
    
    document.getElementById('editRolesList').innerHTML = '<div class="loading">Cargando roles...</div>';
    document.getElementById('editModal').style.display = 'flex';
    
    getUsuarioRoles(id)
        .then(function(usuarioRoles) {
            var rolesList = document.getElementById('editRolesList');
            rolesList.innerHTML = '';
            
            if (usuarioRoles.length === 0) {
                rolesList.innerHTML = '<p>Sin roles asignados</p>';
                return;
            }
            
            usuarioRoles.forEach(function(ur) {
                var label = document.createElement('label');
                label.className = 'role-checkbox';
                label.style.justifyContent = 'space-between';
                label.innerHTML = '<span>' + (ur.StrRol || 'Rol ' + ur.IdRol) + '</span>' +
                    '<button type="button" class="btn-action btn-delete" style="margin:0;" onclick="removeRol(' + usuario.Id + ', ' + ur.IdRol + ')">Eliminar</button>';
                rolesList.appendChild(label);
            });
        })
        .catch(function(error) {
            document.getElementById('editRolesList').innerHTML = '<p>Error: ' + error + '</p>';
        });
}

function removeRol(idUsuario, idRol) {
    if (!confirm('¿Eliminar este rol del usuario?')) {
        return;
    }
    
    deleteUsuarioRol(idUsuario, idRol)
        .then(function() {
            editUsuario(idUsuario);
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

document.getElementById('editUsuarioForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var id = parseInt(document.getElementById('editUsuarioId').value);
    var selectedRol = document.getElementById('editAddRol').value;
    
    var promises = [];
    
    var usuarioDto = {
        Username: document.getElementById('editUsername').value,
        Suspendido: document.getElementById('editSuspendido').value === 'true'
    };
    promises.push(updateUsuario(id, usuarioDto));
    
    if (selectedRol) {
        promises.push(addUsuarioRol({ IdUsuario: id, IdRol: parseInt(selectedRol) }));
    }
    
    Promise.all(promises)
        .then(function() {
            closeEditModal();
            loadUsuarios();
            alert('Usuario actualizado');
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
});

function deleteUsuarioHandler(id) {
    if (!confirm('¿Eliminar usuario con todos sus datos (perfil, direcciones, teléfonos y roles)?')) {
        return;
    }
    
    deleteUsuario(id)
        .then(function() {
            loadUsuarios();
            alert('Usuario eliminado');
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
}

function resetForm() {
    document.getElementById('usuarioForm').reset();
    var checkboxes = document.querySelectorAll('#rolesList input');
    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = false;
    }
}

document.addEventListener('DOMContentLoaded', init);