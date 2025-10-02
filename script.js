// Obtiene los elementos
const heart = document.getElementById('heart');
const messageElement = document.getElementById('message');
const music = document.getElementById('background-music');
const overlay = document.getElementById('welcome-overlay');
const container = document.querySelector('.container');

let clickCount = 0;
let isInitialized = false;

// Función para iniciar la web (música y contenido)
function initializeWeb() {
    if (isInitialized) return;

    // 1. Oculta el overlay y muestra el contenido principal
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
        container.style.opacity = '1';
        container.classList.remove('hidden-content');
    }, 1000); // 1 segundo para la transición

    // 2. Inicia la música (sólo se permite después de una interacción del usuario)
    music.play().catch(error => {
        console.log("El navegador bloqueó el autoplay de la música.");
        // Opcional: mostrar un pequeño mensaje si falla.
    });

    isInitialized = true;
}

// Agrega el listener para el primer clic en el overlay
overlay.addEventListener('click', initializeWeb);


// 3. Lógica del corazón interactivo (anteriormente en el script)
heart.addEventListener('click', function() {
    
    // Si la web aún no está iniciada (por si hacen click en el corazón primero)
    if (!isInitialized) {
        initializeWeb();
    }

    // Efecto de animación de click
    heart.classList.add('clicked');
    setTimeout(() => {
        heart.classList.remove('clicked');
    }, 200);

    // Cambiar mensaje según el número de clicks
    clickCount++;

    if (clickCount === 1) {
        messageElement.textContent = "¡Gracias por hacer mi vida más feliz! ❤️";
    } else if (clickCount === 2) {
        messageElement.textContent = "Te amo muchísimo, Anny. ¡Explora el código y encuentra más sorpresas! 😉";
    } else if (clickCount === 3) {
        messageElement.textContent = "¡Ahora sigue haciendo clic para que el corazón se llene de amor! 🥰";
    } else {
        messageElement.textContent = `¡Más amor para ti! Van ${clickCount} clicks de puro cariño. ✨`;
    }
});