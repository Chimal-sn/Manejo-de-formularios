document.getElementById('registroEvento').addEventListener('submit', function (event) {
    event.preventDefault(); // Evita el envío automático del formulario

    // Variables
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const telefono = document.getElementById('telefono').value;
    const intereses = document.querySelectorAll('input[name="intereses"]:checked');
    const horario = document.querySelector('input[name="horario"]:checked');
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;

    if (!correo.includes('@')) {
        alert('Por favor, ingresa un correo electrónico válido.');
        return;
    }

    if (!nombre || !correo || !telefono || intereses.length === 0 || !horario) {
        alert('Por favor, completa todos los campos obligatorios.');
        return;
    }

    if (intereses.length < 2) {
        alert('Por favor, selecciona un minimo de 2 intereses.');
        return;
    }

    if (telefono.length < 10 || !telefono.match(/^[0-9]+$/)) {
        alert('Por favor, ingresa un número de teléfono válido.');
        return;
    }


    alert('Registro exitoso. ¡Gracias por registrarte!');
});