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

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = document.getElementById('username').value.trim();
    var password = document.getElementById('password').value;
    var messageDiv = document.getElementById('message');
    
    if (!username) {
        messageDiv.textContent = 'Por favor ingresa el usuario';
        messageDiv.className = 'message error';
        return;
    }
    
    if (!password) {
        messageDiv.textContent = 'Por favor ingresa la contraseña';
        messageDiv.className = 'message error';
        return;
    }
    
    messageDiv.textContent = 'Verificando...';
    messageDiv.className = 'message';
    
    login(username, password)
        .then(function(data) {
            localStorage.setItem('user', JSON.stringify(data));
            window.location.href = 'ListaPerfiles.html';
        })
        .catch(function(error) {
            messageDiv.textContent = error;
            messageDiv.className = 'message error';
        });
});