const API_URL = 'http://ubuntu.somee.com/';

function login(username, password) {
    return new Promise(function(resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', API_URL + 'api/v1/Auth/login', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(JSON.parse(xhr.responseText));
            } else if (xhr.status === 401) {
                reject('Usuario o contraseña incorrectos');
            } else if (xhr.status === 400) {
                var response = JSON.parse(xhr.responseText);
                reject(response.message || 'Usuario o contraseña incorrectos');
            } else {
                reject('Error en el servidor');
            }
        };
        
        xhr.onerror = function() {
            reject('Error de conexión');
        };
        
        xhr.send(JSON.stringify({ username: username, password: password }));
    });
}

function getUser() {
    var userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function isAdmin() {
    var user = getUser();
    if (!user || !user.Roles) return false;
    return user.Roles.some(function(rol) {
        return rol.toLowerCase() === 'admin';
    });
}

function canEdit() {
    return isAdmin();
}

function isLoggedIn() {
    return getUser() !== null;
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'Login.html';
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'Login.html';
        return false;
    }
    return true;
}

function requireAdmin() {
    if (!requireAuth()) return false;
    if (!isAdmin()) {
        alert('Acceso denegado. Solo los administradores pueden acceder a esta sección.');
        window.location.href = 'Login.html';
        return false;
    }
    return true;
}

function initAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'Login.html';
        return false;
    }
    
    var user = getUser();
    setupMenu();
    return true;
}

function setupMenu() {
    var user = getUser();
    var adminLinks = document.querySelectorAll('.admin-only');
    
    if (isAdmin()) {
        adminLinks.forEach(function(el) {
            el.style.display = '';
        });
    } else {
        adminLinks.forEach(function(el) {
            el.style.display = 'none';
        });
    }
    
    var userInfo = document.getElementById('userInfo');
    if (userInfo) {
        userInfo.textContent = user.Username + (isAdmin() ? ' (Admin)' : '');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (isLoggedIn()) {
        setupMenu();
    }
});

function redirectByRole() {
    var user = getUser();
    if (!user) {
        window.location.href = 'Login.html';
        return;
    }
    
    if (isAdmin()) {
        window.location.href = 'ListaPerfiles.html';
    } else {
        window.location.href = 'ListaPerfiles.html';
    }
}