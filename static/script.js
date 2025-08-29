// Generar o recuperar un identificador único para el usuario
let userId = localStorage.getItem('userId');
if (!userId) {
    userId = 'user_' + Date.now(); // Crea un ID único basado en la fecha y hora actual
    localStorage.setItem('userId', userId);
}

// Función para obtener la ubicación del usuario
function getUserLocation(callback) {
    if (!navigator.geolocation) {
        alert('Tu navegador no soporta la geolocalización.');
        callback(null);
        return;
    }
    navigator.geolocation.getCurrentPosition(
        function (position) {
            const { latitude, longitude } = position.coords;
            callback({ latitude, longitude });
        },
        function (error) {
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    alert('Permiso para obtener la ubicación denegado.');
                    break;
                case error.POSITION_UNAVAILABLE:
                    alert('La ubicación no está disponible.');
                    break;
                case error.TIMEOUT:
                    alert('Tiempo de espera agotado al intentar obtener la ubicación.');
                    break;
                default:
                    alert('Ocurrió un error al obtener tu ubicación.');
            }
            callback(null);
        }
    );
}

// Solicitar geolocalización automáticamente cuando la página cargue
document.addEventListener('DOMContentLoaded', () => {
    getUserLocation(location => {
        if (location) {
            console.log('Ubicación obtenida automáticamente:', location);
            // Aquí puedes usar la ubicación, por ejemplo, almacenarla o enviarla al backend
        } else {
            console.log('No se pudo obtener la ubicación automáticamente.');
        }
    });
});

// Funciones para abrir y cerrar el menú lateral
function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
}

function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
}

// Configurar eventos para el envío de mensajes
document.getElementById('send-button').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') sendMessage();
});

async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const userMessage = inputField.value.trim();
    if (userMessage === "") return; // No hacer nada si el mensaje está vacío

    // Mostrar el mensaje del usuario en la interfaz del chat
    addMessageToChat(userMessage, 'user');
    inputField.value = ''; // Limpiar el campo de entrada

    // Agregar indicador de "escribiendo"
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('message', 'bot'); // Se ubica en el lado del bot
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('typing-indicator');
    // Crear tres puntos animados
    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('span');
        typingDiv.appendChild(dot);
    }
    typingIndicator.appendChild(typingDiv);
    document.getElementById('messages').appendChild(typingIndicator);
    document.getElementById('messages').scrollTop = document.getElementById('messages').scrollHeight;

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userMessage, user_id: userId })
        });
        const data = await response.json();
        // Eliminar el indicador de escritura
        typingIndicator.remove();
        addMessageToChat(data.reply, 'bot');
    } catch (error) {
        console.error("Error al enviar el mensaje:", error);
        typingIndicator.remove();
        addMessageToChat("Hubo un error al procesar tu solicitud. Intenta nuevamente.", 'bot');
    }
}
// Función para agregar mensajes al contenedor del chat
function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.innerHTML = marked.parse(message);
    document.getElementById('messages').appendChild(messageDiv);
    document.getElementById('messages').scrollTop = document.getElementById('messages').scrollHeight;
}

// Función para alternar entre modo oscuro y claro
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    const darkModeButton = document.querySelector('.toggle-dark-mode');
    darkModeButton.textContent = body.classList.contains('dark-mode') ? '🌜' : '🌞';
}
