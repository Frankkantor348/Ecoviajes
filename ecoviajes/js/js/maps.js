// Sistema de destinos sin Google Maps
let currentDestinations = [];

// Datos de destinos sostenibles
const destinations = [
    {
        id: 1,
        name: "Parque Nacional Manuel Antonio",
        country: "Costa Rica", 
        type: "playa",
        difficulty: "facil",
        rating: "★★★★★",
        description: "Uno de los parques más biodiversos del mundo con playas vírgenes y selva tropical.",
        features: ["Playas", "Biodiversidad", "Ecoturismo"],
        image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        coordinates: "9.3763° N, 84.1375° O"
    },
    {
        id: 2,
        name: "Fiordos de Noruega",
        country: "Noruega",
        type: "aventura", 
        difficulty: "moderado",
        rating: "★★★★☆",
        description: "Fiordos espectaculares con tours en barcos eléctricos y energías renovables.",
        features: ["Fiordos", "Energía Limpia", "Aventura"],
        image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        coordinates: "62.0° N, 7.0° E"
    },
    {
        id: 3,
        name: "Paro Taktsang",
        country: "Bhután",
        type: "cultural",
        difficulty: "dificil",
        rating: "★★★★★",
        description: "El 'Nido del Tigre', monasterio budista en el Himalaya. País carbono negativo.",
        features: ["Cultural", "Montaña", "Espiritual"],
        image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        coordinates: "27.4924° N, 89.3636° E"
    },
    {
        id: 4,
        name: "Islas Galápagos", 
        country: "Ecuador",
        type: "aventura",
        difficulty: "moderado",
        rating: "★★★★★",
        description: "Archipiélago volcánico con especies únicas y estrictas normas de conservación.",
        features: ["Biodiversidad", "Conservación", "Aventura"],
        image: "https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        coordinates: "0.9538° S, 90.9656° O"
    },
    {
        id: 5,
        name: "Montañas Azules",
        country: "Jamaica",
        type: "montaña",
        difficulty: "moderado", 
        rating: "★★★★☆",
        description: "Región cafetalera con agricultura sostenible y ecoturismo comunitario.",
        features: ["Café Sostenible", "Montaña", "Comunidad"],
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        coordinates: "18.0766° N, 76.5782° O"
    }
];

// Inicializar sistema de destinos
function initDestinations() {
    console.log('Inicializando sistema de destinos...');
    
    // Cargar destinos
    loadDestinations();
    
    // Configurar filtros
    setupFilters();
}

// Cargar destinos en la lista
function loadDestinations(filteredDestinations = destinations) {
    currentDestinations = filteredDestinations;
    
    // Limpiar lista
    const locationsList = document.getElementById('locations-list');
    locationsList.innerHTML = '';
    
    // Crear elementos de lista
    filteredDestinations.forEach(destination => {
        createLocationCard(destination);
    });
    
    // Si no hay destinos después del filtrado
    if (filteredDestinations.length === 0) {
        locationsList.innerHTML = '<div class="location-loading">No se encontraron destinos con los filtros seleccionados.</div>';
    }
}

// Actualizar placeholder con información del destino
function updatePlaceholderWithDestination(destination) {
    const placeholder = document.getElementById('map-placeholder');
    placeholder.innerHTML = `
        <div class="placeholder-content">
            <img src="${destination.image}" alt="${destination.name}">
            <h3>${destination.name}</h3>
            <p><strong>${destination.country}</strong> • ${destination.rating}</p>
            <p style="text-align: left; margin: 0.8rem 0; font-size: 0.9rem;">${destination.description}</p>
            <div class="location-features" style="justify-content: center; margin: 0.8rem 0;">
                ${destination.features.map(feature => 
                    `<span class="location-feature">${feature}</span>`
                ).join('')}
            </div>
            <div style="margin: 0.8rem 0; font-size: 0.9rem;">
                <i class="fas fa-map-marker-alt"></i> 
                <span>${destination.coordinates}</span>
            </div>
            <button class="btn-location-info" onclick="showDestinationDetails(${destination.id})" style="margin-top: 0.5rem;">
                <i class="fas fa-calendar-alt"></i> Consultar Disponibilidad
            </button>
        </div>
    `;
}
    
    // Evento al hacer clic en la tarjeta
    card.addEventListener('click', (e) => {
        // No activar si se hace clic en el botón
        if (!e.target.closest('.btn-location-info')) {
            // Remover clase active de todas las tarjetas
            document.querySelectorAll('.location-card').forEach(c => c.classList.remove('active'));
            // Agregar clase active a esta tarjeta
            card.classList.add('active');
            
            // Actualizar placeholder con info del destino
            updatePlaceholderWithDestination(destination);
        }
    });
    
    locationsList.appendChild(card);
}

// Actualizar placeholder con información del destino
function updatePlaceholderWithDestination(destination) {
    const placeholder = document.getElementById('map-placeholder');
    placeholder.innerHTML = `
        <div class="placeholder-content">
            <img src="${destination.image}" alt="${destination.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
            <h3>${destination.name}</h3>
            <p><strong>${destination.country}</strong> - ${destination.rating}</p>
            <p style="text-align: left; margin: 1rem 0;">${destination.description}</p>
            <div class="location-features" style="justify-content: center; margin: 1rem 0;">
                ${destination.features.map(feature => 
                    `<span class="location-feature">${feature}</span>`
                ).join('')}
            </div>
            <div style="margin: 1rem 0;">
                <i class="fas fa-map-marker-alt"></i> 
                <small>Coordenadas: ${destination.coordinates}</small>
            </div>
            <button class="btn" onclick="showDestinationDetails(${destination.id})" style="margin-top: 1rem;">
                <i class="fas fa-calendar-alt"></i> Consultar Disponibilidad
            </button>
        </div>
    `;
}

// Configurar filtros
function setupFilters() {
    const tipoDestino = document.getElementById('tipo-destino');
    const dificultad = document.getElementById('dificultad');
    
    [tipoDestino, dificultad].forEach(select => {
        select.addEventListener('change', filterDestinations);
    });
}

// Filtrar destinos
function filterDestinations() {
    const tipoValue = document.getElementById('tipo-destino').value;
    const dificultadValue = document.getElementById('dificultad').value;
    
    const filtered = destinations.filter(destination => {
        const tipoMatch = tipoValue === 'todos' || destination.type === tipoValue;
        const dificultadMatch = dificultadValue === 'todos' || destination.difficulty === dificultadValue;
        
        return tipoMatch && dificultadMatch;
    });
    
    loadDestinations(filtered);
    
    // Resetear placeholder si hay destinos
    if (filtered.length > 0) {
        resetPlaceholder();
    }
}

// Resetear placeholder
function resetPlaceholder() {
    const placeholder = document.getElementById('map-placeholder');
    placeholder.innerHTML = `
        <div class="placeholder-content">
            <i class="fas fa-map-marked-alt"></i>
            <h3>Mapa Interactivo</h3>
            <p>Selecciona un destino para ver más información.</p>
            <p>Próximamente integraremos Google Maps para que explores nuestros destinos de forma interactiva.</p>
            <div class="placeholder-features">
                <div class="feature-item">
                    <i class="fas fa-map-pin"></i>
                    <span>Ubicaciones exactas</span>
                </div>
                <div class="feature-item">
                    <i class="fas fa-route"></i>
                    <span>Rutas personalizadas</span>
                </div>
                <div class="feature-item">
                    <i class="fas fa-satellite"></i>
                    <span>Vista satelital</span>
                </div>
            </div>
        </div>
    `;
}

// Mostrar detalles del destino
function showDestinationDetails(destinationId) {
    const destination = destinations.find(d => d.id === destinationId);
    if (destination) {
        alert(`🏞️ ${destination.name}\n\n📍 ${destination.country} - ${destination.rating}\n\n${destination.description}\n\n🌍 Características: ${destination.features.join(', ')}\n\n📌 Coordenadas: ${destination.coordinates}\n\n💚 Próximamente: Integración completa con Google Maps`);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('locations-list')) {
        initDestinations();
    }
});