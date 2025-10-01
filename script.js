const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modalTitulo');
const modalDescripcion = document.getElementById('modalDescripcion');
const modalEjemplo = document.getElementById('modalEjemplo');
const modalImg = document.getElementById('modalImg');
const cerrarBtns = document.querySelectorAll('.cerrar'); // botón X

// Abrir modal al hacer clic en cualquier tarjeta
document.querySelectorAll('.canal').forEach(canal => {
    canal.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalTitulo.textContent = canal.querySelector('h3').textContent;
    modalDescripcion.textContent = canal.querySelector('p').textContent;

    // Imagen
    modalImg.src = canal.querySelector('img').src;
    modalImg.alt = canal.querySelector('h3').textContent;

    // Ejemplo
    const ejemplo = canal.querySelector('.ejemplo');
    modalEjemplo.innerHTML = ejemplo ? ejemplo.innerHTML : '';

    // Información adicional según canal
    switch(canal.querySelector('h3').textContent){
        case "Par Trenzado":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Dos conductores de cobre, reducción de interferencias.</p><p><b>Ventajas:</b> Económico, flexible, fácil de instalar.</p><p><b>Desventajas:</b> Distancias cortas, susceptible a interferencias.</p><p>Uso típico: LAN domésticas y oficinas.</p>";
        break;
        case "Cable Coaxial":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Conductor central con blindaje.</p><p><b>Ventajas:</b> Buena protección contra interferencias, fiable.</p><p><b>Desventajas:</b> Más caro que par trenzado, menos flexible.</p><p>Uso típico: TV por cable, CCTV.</p>";
        break;
        case "Fibra Óptica":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Transmisión por luz, alta velocidad.</p><p><b>Ventajas:</b> Gran capacidad y seguridad.</p><p><b>Desventajas:</b> Costosa, requiere equipo especializado.</p><p>Uso típico: Internet de alta velocidad, redes backbone.</p>";
        break;
        case "Radiofrecuencia":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Ondas electromagnéticas, cobertura amplia.</p><p><b>Ventajas:</b> Sin cables, fácil de expandir.</p><p><b>Desventajas:</b> Susceptible a interferencias.</p><p>Uso típico: Radios, WiFi, comunicaciones móviles.</p>";
        break;
        case "Microondas":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Enlaces punto a punto, alta frecuencia.</p><p><b>Ventajas:</b> Alta velocidad, confiable en línea de visión.</p><p><b>Desventajas:</b> Requiere antenas directas, condiciones climáticas afectan.</p><p>Uso típico: Enlaces punto a punto, satélites.</p>";
        break;
        case "Infrarrojo":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Luz infrarroja, corta distancia.</p><p><b>Ventajas:</b> Económico, sin interferencias electromagnéticas.</p><p><b>Desventajas:</b> Solo línea directa, alcance limitado.</p><p>Uso típico: Controles remotos, comunicación corta distancia.</p>";
        break;
        case "Satélite":
        modalEjemplo.innerHTML += "<p><b>Características:</b> Señales retransmitidas desde satélites.</p><p><b>Ventajas:</b> Cobertura global, útil en áreas remotas.</p><p><b>Desventajas:</b> Costoso, retardo por distancia.</p><p>Uso típico: Televisión satelital, GPS, Internet en áreas aisladas.</p>";
        break;
    }
    });
});

// Cerrar modal
cerrarBtns.forEach(btn => {
    btn.addEventListener('click', () => modal.style.display = 'none');
});

// Cerrar al hacer clic fuera del contenido
window.addEventListener('click', e => {
    if(e.target == modal) modal.style.display = 'none';
});
