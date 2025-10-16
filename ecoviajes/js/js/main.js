// EcoViajes - Main JavaScript
console.log('🌿 EcoViajes JS cargado');

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Función para inicializar botones de paquetes
function inicializarBotonesPaquetes() {
    console.log('🔄 Inicializando botones de paquetes...');
    
    const botones = document.querySelectorAll('.destination-card .btn');
    console.log(`🔍 Encontrados ${botones.length} botones potenciales`);
    
    botones.forEach((boton, index) => {
        const textoBoton = boton.textContent.trim().toLowerCase();
        if (textoBoton.includes('ver') && textoBoton.includes('paquete')) {
            console.log(`✅ Configurando botón ${index + 1}: "${boton.textContent.trim()}"`);
            
            // Remover cualquier evento existente y clonar
            const nuevoBoton = boton.cloneNode(true);
            boton.parentNode.replaceChild(nuevoBoton, boton);
            
            // Agregar evento de clic
            nuevoBoton.addEventListener('click', function(e) {
                console.log('🎯 CLIC EN BOTÓN DETECTADO!');
                e.preventDefault();
                e.stopPropagation();
                
                const card = this.closest('.destination-card');
                const destino = card.querySelector('h3').textContent;
                console.log(`📍 Abriendo paquetes para: ${destino}`);
                
                mostrarPaquetesEcoViajes(destino);
            });
            
            nuevoBoton.style.cursor = 'pointer';
        }
    });
}

// Función para mostrar paquetes usando clases CSS
function mostrarPaquetesEcoViajes(destino) {
    console.log(`📦 Mostrando paquetes para: ${destino}`);
    
    const paquetesData = {
        'Costa Rica': [
            { 
                nombre: 'Aventura Ecológica', 
                precio: '$899', 
                duracion: '7 días', 
                features: ['Eco-lodges certificados', 'Guías locales especializados', 'Tours en parques nacionales', 'Transporte sostenible'] 
            },
            { 
                nombre: 'Experiencia Premium', 
                precio: '$1,299', 
                duracion: '10 días', 
                features: ['Lodge de lujo sostenible', 'Tours privados personalizados', 'Gastronomía orgánica incluida', 'Actividades exclusivas'] 
            }
        ],
        'Noruega': [
            { 
                nombre: 'Fiordos Nórdicos', 
                precio: '$1,299', 
                duracion: '8 días', 
                features: ['Cruceros eléctricos por fiordos', 'Avistamiento de aurora boreal', 'Hoteles ecológicos certificados', 'Guías nórdicos especializados'] 
            }
        ],
        'Bhután': [
            { 
                nombre: 'Cultura Himalaya', 
                precio: '$2,199', 
                duracion: '10 días', 
                features: ['Visita a monasterios ancestrales', 'Trekking con guías locales', 'Inmersión cultural completa', 'Tasa turística incluida'] 
            }
        ]
    };
    
    const paquetes = paquetesData[destino] || [];
    
    // Crear elementos del modal usando clases CSS
    const modal = document.createElement('div');
    modal.id = 'eco-modal';
    modal.className = 'eco-modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'eco-modal-content';
    
    // Botón cerrar
    const closeButton = document.createElement('button');
    closeButton.className = 'eco-modal-close';
    closeButton.innerHTML = '×';
    closeButton.addEventListener('click', cerrarModal);
    
    // Título
    const title = document.createElement('h2');
    title.className = 'eco-modal-title';
    title.innerHTML = `🎒 Paquetes para ${destino}`;
    
    // Contenedor de paquetes
    const paquetesContainer = document.createElement('div');
    
    if (paquetes.length > 0) {
        paquetes.forEach(paquete => {
            const paqueteCard = document.createElement('div');
            paqueteCard.className = 'paquete-card-modal';
            
            // Nombre del paquete
            const nombre = document.createElement('h3');
            nombre.className = 'paquete-card-title';
            nombre.textContent = paquete.nombre;
            
            // Información del paquete
            const infoDiv = document.createElement('div');
            infoDiv.className = 'paquete-info';
            
            const duracion = document.createElement('span');
            duracion.innerHTML = `<strong>Duración:</strong> ${paquete.duracion}`;
            
            const precio = document.createElement('span');
            precio.className = 'paquete-precio';
            precio.textContent = paquete.precio;
            
            infoDiv.appendChild(duracion);
            infoDiv.appendChild(precio);
            
            // Características
            const featuresList = document.createElement('ul');
            featuresList.className = 'paquete-features';
            
            paquete.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });
            
            // Botón solicitar
            const btnSolicitar = document.createElement('button');
            btnSolicitar.className = 'btn-solicitar';
            btnSolicitar.innerHTML = '📅 Solicitar Información';
            btnSolicitar.addEventListener('click', function() {
                solicitarPaquete(destino, paquete.nombre);
            });
            
            // Ensamblar tarjeta
            paqueteCard.appendChild(nombre);
            paqueteCard.appendChild(infoDiv);
            paqueteCard.appendChild(featuresList);
            paqueteCard.appendChild(btnSolicitar);
            
            paquetesContainer.appendChild(paqueteCard);
        });
    } else {
        const emptyState = document.createElement('div');
        emptyState.className = 'no-paquetes';
        emptyState.innerHTML = `
            <div class="no-paquetes-icon">📭</div>
            <p>Próximamente tendremos paquetes disponibles para ${destino}</p>
        `;
        paquetesContainer.appendChild(emptyState);
    }
    
    // Ensamblar modal
    modalContent.appendChild(closeButton);
    modalContent.appendChild(title);
    modalContent.appendChild(paquetesContainer);
    modal.appendChild(modalContent);
    
    // Remover modal existente y agregar nuevo
    const modalExistente = document.getElementById('eco-modal');
    if (modalExistente) modalExistente.remove();
    
    document.body.appendChild(modal);
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cerrarModal();
        }
    });
    
    console.log('✅ Modal mostrado correctamente');
}

// Función para cerrar modal
function cerrarModal() {
    const modal = document.getElementById('eco-modal');
    if (modal) modal.remove();
    console.log('❌ Modal cerrado');
}

// Función para solicitar paquete
function solicitarPaquete(destino, paquete) {
    console.log(`📞 Solicitando: ${paquete} para ${destino}`);
    cerrarModal();
    
    const contacto = document.getElementById('contacto');
    if (contacto) {
        contacto.scrollIntoView({ behavior: 'smooth' });
        
        setTimeout(() => {
            const mensaje = document.getElementById('mensaje');
            if (mensaje) {
                mensaje.value = `Hola, me interesa el paquete "${paquete}" para ${destino}. Por favor envíenme más información sobre disponibilidad, fechas y proceso de reserva.`;
                mensaje.focus();
            }
        }, 500);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM listo - Inicializando EcoViajes');
    inicializarBotonesPaquetes();
});

// Re-intentar inicialización por si hay carga dinámica
setTimeout(inicializarBotonesPaquetes, 1000);