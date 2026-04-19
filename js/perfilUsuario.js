function loadUsuariosSelect() {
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

function getUrlParams() {
    var params = {};
    var urlParams = window.location.search.substring(1).split('&');
    for (var i = 0; i < urlParams.length; i++) {
        var param = urlParams[i].split('=');
        if (param.length === 2) {
            params[param[0]] = decodeURIComponent(param[1]);
        }
    }
    return params;
}

function getPerfilById(id) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', API_URL + 'api/v1/PerfilesUsuarios/' + id, true);
        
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

function createPerfil(perfilData) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/PerfilesUsuarios', true);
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
        
        xhr.send(JSON.stringify(perfilData));
    });
}

function updatePerfil(id, perfilData) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('PUT', API_URL + 'api/v1/PerfilesUsuarios/' + id, true);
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
        
        xhr.send(JSON.stringify(perfilData));
    });
}

function createDireccion(direccionData) {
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
        
        xhr.send(JSON.stringify(direccionData));
    });
}

function updateDireccion(id, direccionData) {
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
        
        xhr.send(JSON.stringify(direccionData));
    });
}

function createTelefono(telefonoData) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/Telefonos', true);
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
        
        xhr.send(JSON.stringify(telefonoData));
    });
}

function updateTelefono(id, telefonoData) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('PUT', API_URL + 'api/v1/Telefonos/' + id, true);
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
        
        xhr.send(JSON.stringify(telefonoData));
    });
}

function init() {
    var user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        window.location.href = 'Login.html';
        return;
    }
    
    loadUsuariosSelect()
        .then(function(usuarios) {
            var select = document.getElementById('idUsuario');
            select.innerHTML = '<option value="">-- Seleccionar Usuario --</option>';
            usuarios.forEach(function(usuario) {
                var option = document.createElement('option');
                option.value = usuario.Id;
                option.textContent = usuario.Username;
                select.appendChild(option);
            });
        })
        .catch(function(error) {
            console.error('Error cargar usuarios: ' + error);
        });
    
    var params = getUrlParams();
    var isViewMode = params.view === 'true';
    
    if (params.id && isViewMode) {
        document.getElementById('pageTitle').textContent = 'Ver Perfil de Usuario';
        getPerfilById(params.id)
            .then(function(perfil) {
                fillForm(perfil, true);
                showPerfilDetalle(perfil);
                document.getElementById('viewModal').style.display = 'flex';
            })
            .catch(function(error) {
                alert('Error: ' + error);
            });
    } else if (params.id) {
        document.getElementById('pageTitle').textContent = 'Editar Perfil de Usuario';
        getPerfilById(params.id)
            .then(function(perfil) {
                fillForm(perfil, false);
            })
            .catch(function(error) {
                alert('Error: ' + error);
            });
    } else {
        document.getElementById('pageTitle').textContent = 'Nuevo Perfil de Usuario';
    }
}

function fillForm(perfil, readOnly) {
    document.getElementById('perfilId').value = perfil.Id || '';
    document.getElementById('nombre').value = perfil.Nombre || '';
    document.getElementById('apellidoPaterno').value = perfil.ApellidoPaterno || '';
    document.getElementById('apellidoMaterno').value = perfil.ApellidoMaterno || '';
    document.getElementById('fechaNacimiento').value = perfil.FechaNacimiento ? perfil.FechaNacimiento.split('T')[0] : '';
    document.getElementById('rfc').value = perfil.Rfc || '';
    
    if (readOnly) {
        document.getElementById('idUsuario').value = perfil.IdUsuario || '';
    } else {
        document.getElementById('idUsuario').value = perfil.IdUsuario || '';
        document.getElementById('idUsuario').disabled = true;
    }
    
    document.getElementById('direccionId').value = '';
    document.getElementById('telefonoId').value = '';
    
    if (perfil.DireccionDtos && perfil.DireccionDtos.length > 0) {
        var dir = perfil.DireccionDtos[0];
        document.getElementById('direccionId').value = dir.Id || '';
        document.getElementById('calle').value = dir.Calle || '';
        document.getElementById('colonia').value = dir.Colonia || '';
        document.getElementById('numInterior').value = dir.NumInterior || '';
        document.getElementById('numExterior').value = dir.NumExterior || '';
        document.getElementById('municipio').value = dir.Municipio || '';
    }
    
    if (perfil.TelefonosDtos && perfil.TelefonosDtos.length > 0) {
        var tel = perfil.TelefonosDtos[0];
        document.getElementById('telefonoId').value = tel.Id || '';
        document.getElementById('celular').value = tel.Celular || '';
        document.getElementById('telefonoCasa').value = tel.Casa || '';
        document.getElementById('telefonoOficina').value = tel.Oficina || '';
    }
    
    if (readOnly) {
        var inputs = document.querySelectorAll('#perfilForm input');
        for (var i = 0; i < inputs.length; i++) {
            inputs[i].disabled = true;
        }
        document.querySelector('button[type="submit"]').style.display = 'none';
    } else if (!canEdit()) {
        document.querySelector('button[type="submit"]').style.display = 'none';
    }
}

function showPerfilDetalle(perfil) {
    var detailHtml = '<div class="detail-section">' +
        '<h4>Datos del Perfil</h4>' +
        '<div class="detail-item"><span class="detail-label">Nombre:</span> ' + (perfil.Nombre || '-') + '</div>' +
        '<div class="detail-item"><span class="detail-label">Apellido P.:</span> ' + (perfil.ApellidoPaterno || '-') + '</div>' +
        '<div class="detail-item"><span class="detail-label">Apellido M.:</span> ' + (perfil.ApellidoMaterno || '-') + '</div>' +
        '<div class="detail-item"><span class="detail-label">Fecha Nac.:</span> ' + (perfil.FechaNacimiento ? perfil.FechaNacimiento.split('T')[0] : '-') + '</div>' +
        '<div class="detail-item"><span class="detail-label">RFC:</span> ' + (perfil.Rfc || '-') + '</div>' +
        '</div>';
    
    if (perfil.DireccionDtos && perfil.DireccionDtos.length > 0) {
        var dir = perfil.DireccionDtos[0];
        detailHtml += '<div class="detail-section">' +
            '<h4>Dirección</h4>' +
            '<div class="detail-item"><span class="detail-label">Calle:</span> ' + (dir.Calle || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">Colonia:</span> ' + (dir.Colonia || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">No. Int.:</span> ' + (dir.NumInterior || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">No. Ext.:</span> ' + (dir.NumExterior || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">Municipio:</span> ' + (dir.Municipio || '-') + '</div>' +
            '</div>';
    }
    
    if (perfil.TelefonosDtos && perfil.TelefonosDtos.length > 0) {
        var tel = perfil.TelefonosDtos[0];
        detailHtml += '<div class="detail-section">' +
            '<h4>Teléfonos</h4>' +
            '<div class="detail-item"><span class="detail-label">Celular:</span> ' + (tel.Celular || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">Casa:</span> ' + (tel.Casa || '-') + '</div>' +
            '<div class="detail-item"><span class="detail-label">Oficina:</span> ' + (tel.Oficina || '-') + '</div>' +
            '</div>';
    }
    
    document.getElementById('perfilDetalle').innerHTML = detailHtml;
}

function closeViewModal() {
    window.location.href = 'ListaPerfiles.html';
}

document.getElementById('perfilForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var perfilId = document.getElementById('perfilId').value;
    
    var hasDireccion = document.getElementById('calle').value || document.getElementById('colonia').value;
    var hasTelefono = document.getElementById('celular').value || document.getElementById('telefonoCasa').value;
    
    var perfilData = {
        Id: perfilId ? parseInt(perfilId) : 0,
        Nombre: document.getElementById('nombre').value,
        ApellidoPaterno: document.getElementById('apellidoPaterno').value,
        ApellidoMaterno: document.getElementById('apellidoMaterno').value,
        FechaNacimiento: document.getElementById('fechaNacimiento').value,
        Rfc: document.getElementById('rfc').value,
        IdUsuario: parseInt(document.getElementById('idUsuario').value)
    };
    
    if (hasDireccion) {
        var dirId = document.getElementById('direccionId').value;
        perfilData.Direccion = {
            Id: dirId ? parseInt(dirId) : 0,
            Calle: document.getElementById('calle').value,
            Colonia: document.getElementById('colonia').value,
            NumInterior: document.getElementById('numInterior').value,
            NumExterior: document.getElementById('numExterior').value,
            Municipio: document.getElementById('municipio').value,
            IdPerfilUsuario: parseInt(perfilId)
        };
    }
    
    if (hasTelefono) {
        var telId = document.getElementById('telefonoId').value;
        perfilData.Telefono = {
            Id: telId ? parseInt(telId) : 0,
            Celular: document.getElementById('celular').value,
            Casa: document.getElementById('telefonoCasa').value,
            Oficina: document.getElementById('telefonoOficina').value,
            IdPerfilUsuario: parseInt(perfilId)
        };
    }
    
    var promise;
    if (perfilId) {
        promise = updatePerfil(perfilId, perfilData);
    } else {
        promise = createPerfil(perfilData);
    }
    
    promise
        .then(function() {
            alert('Perfil guardado correctamente');
            window.location.href = 'ListaPerfiles.html';
        })
        .catch(function(error) {
            alert('Error: ' + error);
        });
});

document.addEventListener('DOMContentLoaded', init);