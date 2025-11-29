// Datos de paquetes por destino
const paquetes = {
    'costa rica': {
        destino: 'Costa Rica - Aventura en la Naturaleza',
        imagen: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        precio: '$1,299 USD',
        duracion: '8 días / 7 noches',
        incluye: [
            'Alojamiento en eco-lodge con energía solar',
            'Todas las comidas (opción vegetariana disponible)',
            'Guía local certificado bilingüe',
            'Transporte en vehículos eléctricos',
            'Entradas a parques nacionales',
            'Tour de observación de aves',
            'Actividades de reforestación'
        ],
        sostenibilidad: [
            'Compensación del 100% de huella de carbono',
            'Apoyo a comunidad local indígena',
            'Alimentación de km 0 (productos locales)',
            'Uso exclusivo de energías renovables',
            'Programa de conservación de tortugas'
        ]
    },
    'noruega': {
        destino: 'Noruega - Fiordos y Auroras Boreales',
        imagen: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        precio: '$2,199 USD',
        duracion: '10 días / 9 noches',
        incluye: [
            'Alojamiento en hoteles con certificación ecológica',
            'Crucero por fiordos en barco eléctrico',
            'Guía especializado en naturaleza nórdica',
            'Transporte en tren eléctrico',
            'Excursión para ver auroras boreales',
            'Comidas con ingredientes locales',
            'Visita a granjas sostenibles'
        ],
        sostenibilidad: [
            'Transporte 100% eléctrico',
            'Apoyo a pescadores locales',
            'Alojamientos con certificación Green Key',
            'Tours en grupos reducidos',
            'Contribución a proyectos de conservación ártica'
        ]
    },
    'rusia': {
        destino: 'Rusia - Expedición a la Taiga Siberiana',
        imagen: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        precio: '$1,899 USD',
        duracion: '12 días / 11 noches',
        incluye: [
            'Alojamiento en eco-cabañas tradicionales',
            'Guía local experto en fauna siberiana',
            'Transporte en vehículos adaptados',
            'Todas las comidas con productos locales',
            'Excursión al Lago Baikal',
            'Avistamiento de fauna local',
            'Taller de cultura siberiana'
        ],
        sostenibilidad: [
            'Apoyo a comunidades nómadas locales',
            'Proyecto de conservación del tigre siberiano',
            'Uso de energías renovables en alojamientos',
            'Turismo de bajo impacto ambiental',
            'Preservación de culturas indígenas'
        ]
    }
};

// Inicializar modal de paquetes
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('modal-paquetes');
    const closeModal = document.querySelector('.close-modal');
    const btnCerrar = document.getElementById('btn-cerrar-modal');
    const btnContactar = document.getElementById('btn-contactar');
    
    console.log('✅ Modal de paquetes inicializando...');
    console.log('🔍 Elementos encontrados:', {
        modal: modal,
        closeModal: closeModal,
        btnCerrar: btnCerrar,
        btnContactar: btnContactar
    });
    
    // Event listeners para botones "Ver Paquetes"
    document.querySelectorAll('.btn-ver-paquetes').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('🎯 Botón Ver Paquetes clickeado');
            const destino = this.closest('.destination-card').querySelector('h3').textContent.toLowerCase();
            console.log('📍 Destino seleccionado:', destino);
            mostrarPaquete(destino);
        });
    });
    
    // Cerrar modal
    [closeModal, btnCerrar].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function() {
                modal.style.display = 'none';
            });
        }
    });
    
    // Cerrar al hacer clic fuera del modal
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Botón contactar
    if (btnContactar) {
        btnContactar.addEventListener('click', function() {
            const destino = document.getElementById('modal-destino').textContent;
            const mensaje = `Hola EcoViajes, me interesa el paquete de ${destino}. ¿Podrían darme más información?`;
            const urlWhatsApp = `https://wa.me/3208858643?text=${encodeURIComponent(mensaje)}`;
            window.open(urlWhatsApp, '_blank');
        });
    }
});

function mostrarPaquete(destinoKey) {
    const modal = document.getElementById('modal-paquetes');
    const paquete = paquetesData[destinoKey];
    
    if (!paquete) {
        alert('Paquete no disponible. Por favor contáctanos.');
        return;
    }
    
    // ✅ ESTA ES LA LÍNEA CLAVE - Cambiar display a 'block'
    modal.style.display = 'block';
    
    // Actualizar contenido...
    document.getElementById('modal-titulo').textContent = `Paquetes - ${paquete.destino}`;
    document.getElementById('modal-imagen').src = paquete.imagen;
    document.getElementById('modal-destino').textContent = paquete.destino;
    document.getElementById('modal-precio').textContent = paquete.precio;
    document.getElementById('modal-duracion').textContent = `Duración: ${paquete.duracion}`;
    
    // Llenar listas
    document.getElementById('modal-incluye').innerHTML = paquete.incluye.map(item => `<li>${item}</li>`).join('');
    document.getElementById('modal-sostenibilidad').innerHTML = paquete.sostenibilidad.map(item => `<li>${item}</li>`).join('');
}