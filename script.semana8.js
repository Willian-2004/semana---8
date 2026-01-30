document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Lógica del Botón de Alerta
    const btnAlerta = document.getElementById('btnAlerta');
    btnAlerta.addEventListener('click', function() {
        alert('✨ ¡Hola! Esta es una alerta interactiva creada con JavaScript.');
    });

    // 2. Validación Dinámica del Formulario
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', function(event) {
        // Si el formulario no es válido, detenemos el envío
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            alert('¡Formulario enviado con éxito! 🚀');
        }

        // Agregamos la clase de Bootstrap para mostrar visualmente los errores
        form.classList.add('was-validated');
    }, false);
});