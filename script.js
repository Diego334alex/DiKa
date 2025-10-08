const texts = [
    "Te Amo",
    "Bunny Bonita",
    "DiKa será Sempiterno",
    "Mi vida",
    "My love",
    "Eres preciosa",
    "Me encantas",
    "Amor de mi vida",
    "Para Ti",
    "Mi Corazón",
    "Eres mi todo",
    "Mi Cielo",
    "Felices por siempre",
    "Te adoro",
    "Eres mi alma gemela",
    "Futura Esposa",
    "Futura madre de mis hijos", 
    "MI MAMI",
    "Te extraño tanto",
    "Te necesito",
    "Quédate conmigo",
    "DE TU ALEX",
    "PARA MI ALEXA",
    "02 DCM",
    "06 DCM",
];

// NUEVA LISTA SOLO DE EMOJIS
const emojis = [
    "❤️", "🌻🌝", "✨", "💕", "💞", "🌟", "💫", "❤️‍🔥🖇", "🥰", "😘", "👫", "👩‍❤️‍💋‍👨", "❤️‍🔥💍"
];

const container = document.getElementById('love-container');
const totalWords = 40; // Cantidad total de palabras

function createLoveWord() {
    // 1. Decidir si será palabra o solo emoji (50/50)
    let content;
    let baseFontSize = 1.5; // Tamaño base para palabras

    if (Math.random() < 0.5) {
        // Opción 1: Elegir un mensaje de amor
        content = texts[Math.floor(Math.random() * texts.length)];
    } else {
        // Opción 2: Elegir un emoji
        content = emojis[Math.floor(Math.random() * emojis.length)];
        baseFontSize = 1.5; // Haz el emoji un poco más grande
    }

    // 2. Crear el elemento de la palabra (el resto es igual)
    const word = document.createElement('span');
    word.classList.add('love-word');
    
    // Asignar el contenido y el tamaño
    word.textContent = content;
    word.style.fontSize = `${baseFontSize}em`; // Asigna el tamaño

    // 3. Posicionar la palabra (usa los ajustes que hicimos antes)
    const maxLeft = content.lenght > 10 ? 80 : 90;
    const startX = Math.random() * maxLeft;
    const startY = 70 + Math.random() * 30; // 70% inferior de la pantalla
    
    word.style.left = `${startX}vw`;
    word.style.top = `${startY}vh`;
    
    // 4. Asignar un retraso
    const randomDelay = Math.random() * 40; // Usa 20s de tu animación lenta
    word.style.setProperty('--delay', `${randomDelay}s`);

    // 5. Añadir la palabra al contenedor
    container.appendChild(word);
    
    // 6. Eliminar la palabra después de que termine la animación
    word.addEventListener('animationend', () => {
        word.remove();
    });
}

// Función principal para iniciar el efecto
function startLoveEffect() {
    let count = 0;
    const intervalTime = 300; // Crea una palabra

    const intervalId = setInterval(() => {
        if (count < totalWords) {
            createLoveWord();
            count++;
        } else {
            // Una vez que se crean todas las palabras iniciales, las seguimos creando
            // de forma más espaciada para un flujo constante
            clearInterval(intervalId);
            setInterval(createLoveWord, 500); // Crea una palabra
        }
    }, intervalTime);
}

// Iniciar el efecto cuando la página esté completamente cargada
document.addEventListener('DOMContentLoaded', startLoveEffect);