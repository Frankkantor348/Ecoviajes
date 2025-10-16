// carbon-calculator.js

// Factores de emisión (kg CO₂ por km por persona)
const factoresEmision = {
    avion: 0.25,
    auto: 0.18,
    tren: 0.04,
    autobus: 0.08,
    'transporte-local': 0.12
};

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Calculadora de Huella de Carbono inicializando...');
    
    // Elementos del DOM
    const calcularBtn = document.getElementById('calcular-huella');
    const recalcularBtn = document.getElementById('recalcular');
    const saberMasBtn = document.getElementById('saber-mas');
    const resultsContainer = document.getElementById('results-container');
    const formulario = document.querySelector('.calculator-form');
    
    // Verificar que todos los elementos existan
    if (!calcularBtn) {
        console.error('❌ No se encontró el botón calcular-huella');
        return;
    }
    
    if (!formulario) {
        console.error('❌ No se encontró el formulario');
        return;
    }
    
    console.log('✅ Todos los elementos del DOM encontrados');

    // Calcular huella de carbono
    calcularBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('🟡 Botón calcular clickeado');
        
        try {
            const transporte = document.getElementById('transporte').value;
            const distancia = parseFloat(document.getElementById('distancia').value);
            const duracion = parseInt(document.getElementById('duracion').value);
            const viajeros = parseInt(document.getElementById('viajeros').value);
            
            console.log('📊 Datos capturados:', { transporte, distancia, duracion, viajeros });
            
            // Validaciones básicas
            if (!validarFormulario(transporte, distancia, duracion, viajeros)) {
                return;
            }
            
            // Calcular emisiones
            const resultado = calcularEmisiones(transporte, distancia, duracion, viajeros);
            console.log('📈 Resultado del cálculo:', resultado);
            
            // Mostrar resultados
            mostrarResultados(resultado);
            
            // Mostrar resultados y ocultar formulario
            formulario.style.display = 'none';
            resultsContainer.style.display = 'block';
            
            console.log('✅ Cálculo completado exitosamente');
            
        } catch (error) {
            console.error('❌ Error en el cálculo:', error);
            mostrarError('Ocurrió un error inesperado. Por favor, intenta nuevamente.');
        }
    });
    
    // Recalcular
    recalcularBtn.addEventListener('click', function() {
        console.log('🔄 Recalculando...');
        formulario.style.display = 'block';
        resultsContainer.style.display = 'none';
        resetearFormulario();
    });
    
    // Saber más
    if (saberMasBtn) {
        saberMasBtn.addEventListener('click', function() {
            mostrarInformacionAdicional();
        });
    }
    
    // Efectos de hover en las tarjetas de tips
    const tipCards = document.querySelectorAll('.tip-card');
    tipCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Agregar validación en tiempo real
    agregarValidacionEnTiempoReal();
    
    console.log('✅ Calculadora de Huella de Carbono inicializada correctamente');
});

// ===== FUNCIONES AUXILIARES =====

function validarFormulario(transporte, distancia, duracion, viajeros) {
    console.log('🔍 Validando formulario...');
    
    if (!transporte) {
        mostrarError('Por favor, selecciona un medio de transporte.');
        return false;
    }
    
    if (!distancia || isNaN(distancia) || distancia < 1 || distancia > 50000) {
        mostrarError('Por favor, ingresa una distancia válida entre 1 y 50,000 km.');
        return false;
    }
    
    if (!duracion || isNaN(duracion) || duracion < 1 || duracion > 365) {
        mostrarError('Por favor, ingresa una duración válida entre 1 y 365 días.');
        return false;
    }
    
    if (!viajeros || isNaN(viajeros) || viajeros < 1 || viajeros > 20) {
        mostrarError('Por favor, ingresa un número válido de viajeros entre 1 y 20.');
        return false;
    }
    
    console.log('✅ Formulario validado correctamente');
    return true;
}

function mostrarError(mensaje) {
    console.error('❌ Error:', mensaje);
    
    // Crear o actualizar elemento de error
    let errorElement = document.getElementById('carbon-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = 'carbon-error';
        errorElement.style.cssText = `
            background: #ffebee;
            color: #c62828;
            padding: 12px;
            border-radius: 8px;
            margin-bottom: 15px;
            border-left: 4px solid #c62828;
            font-size: 0.9rem;
            font-weight: 500;
        `;
        const formulario = document.querySelector('.calculator-form');
        if (formulario) {
            formulario.insertBefore(errorElement, formulario.firstChild);
        }
    }
    
    errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensaje}`;
    
    // Auto-eliminar después de 5 segundos
    setTimeout(() => {
        if (errorElement && errorElement.parentNode) {
            errorElement.parentNode.removeChild(errorElement);
        }
    }, 5000);
}

function calcularEmisiones(transporte, distancia, duracion, viajeros) {
    console.log('🧮 Calculando emisiones...');
    
    const factor = factoresEmision[transporte] || 0.1;
    console.log(`📊 Factor de emisión para ${transporte}: ${factor} kg CO₂/km`);
    
    // Cálculo de emisiones
    const emisionesTransporte = distancia * factor;
    const emisionesAlojamiento = duracion * 12; // 12kg CO₂ por día de alojamiento
    const emisionesTotales = (emisionesTransporte + emisionesAlojamiento) * viajeros;
    const emisionesPorPersona = emisionesTotales / viajeros;
    
    console.log(`📊 Emisiones transporte: ${emisionesTransporte} kg CO₂`);
    console.log(`📊 Emisiones alojamiento: ${emisionesAlojamiento} kg CO₂`);
    console.log(`📊 Emisiones totales: ${emisionesTotales} kg CO₂`);
    
    // Calcular árboles necesarios para compensar (1 árbol absorbe ~21 kg CO₂ al año)
    const arbolesNecesarios = Math.ceil(emisionesTotales / 21);
    
    return {
        transporte: transporte,
        emisionesTotales: Math.round(emisionesTotales),
        emisionesPorPersona: Math.round(emisionesPorPersona),
        arbolesNecesarios: arbolesNecesarios,
        distancia: distancia,
        duracion: duracion,
        viajeros: viajeros
    };
}

function mostrarResultados(resultado) {
    console.log('📋 Mostrando resultados...');
    
    // Actualizar elementos del DOM
    const elements = {
        'carbon-score': `${resultado.emisionesTotales} kg CO₂`,
        'emisiones-totales': `${resultado.emisionesTotales} kg CO₂`,
        'emisiones-persona': `${resultado.emisionesPorPersona} kg CO₂`,
        'equivalente-arboles': `${resultado.arbolesNecesarios} árboles`,
        'arboles-compensar': `${resultado.arbolesNecesarios} árboles`
    };
    
    Object.keys(elements).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = elements[id];
            console.log(`✅ Actualizado ${id}: ${elements[id]}`);
        } else {
            console.error(`❌ No se encontró el elemento con id: ${id}`);
        }
    });
    
    // Agregar información contextual
    agregarInformacionContextual(resultado);
}

function agregarInformacionContextual(resultado) {
    const infoContextual = `
        💡 Información de tu viaje:
        • Distancia: ${resultado.distancia} km
        • Duración: ${resultado.duracion} días
        • Viajeros: ${resultado.viajeros} persona(s)
        • Transporte: ${document.getElementById('transporte').options[document.getElementById('transporte').selectedIndex].text}
    `;
    console.log(infoContextual);
}

function resetearFormulario() {
    console.log('🔄 Reseteando formulario...');
    
    const elementos = {
        'transporte': '',
        'distancia': '',
        'duracion': '',
        'viajeros': '1'
    };
    
    Object.keys(elementos).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.value = elementos[id];
        }
    });
    
    // Eliminar mensajes de error si existen
    const errorElement = document.getElementById('carbon-error');
    if (errorElement) {
        errorElement.remove();
    }
    
    console.log('✅ Formulario reseteado');
}

function mostrarInformacionAdicional() {
    const mensaje = `
        🌱 **Compensación de Huella de Carbono**
        
        Tu huella de carbono representa las emisiones de gases de efecto invernadero 
        generadas por tus actividades de viaje.
        
        **Formas de compensar:**
        • Plantar árboles que absorban CO₂
        • Apoyar proyectos de energía renovable
        • Contribuir a programas de conservación
        • Elegir opciones de transporte sostenible
        
        Cada pequeño cambio cuenta para un planeta más saludable.
    `;
    
    alert(mensaje.replace(/\n\s*/g, '\n'));
}

function agregarValidacionEnTiempoReal() {
    console.log('🔍 Agregando validación en tiempo real...');
    
    const inputs = ['distancia', 'duracion', 'viajeros'];
    
    inputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', function() {
                const valor = this.value;
                if (valor && (isNaN(valor) || valor < 1)) {
                    this.style.borderColor = '#c62828';
                    this.style.backgroundColor = '#ffebee';
                } else {
                    this.style.borderColor = '#e1e5e9';
                    this.style.backgroundColor = '#f8f9fa';
                }
            });
        }
    });
    
    const select = document.getElementById('transporte');
    if (select) {
        select.addEventListener('change', function() {
            if (this.value) {
                this.style.borderColor = '#4caf50';
                this.style.backgroundColor = '#f1f8e9';
            } else {
                this.style.borderColor = '#e1e5e9';
                this.style.backgroundColor = '#f8f9fa';
            }
        });
    }
}

// Función para probar la calculadora
function probarCalculadora() {
    console.log('🧪 Probando calculadora...');
    
    // Simular datos de prueba
    document.getElementById('transporte').value = 'avion';
    document.getElementById('distancia').value = '1000';
    document.getElementById('duracion').value = '7';
    document.getElementById('viajeros').value = '2';
    
    console.log('✅ Datos de prueba cargados');
}

// Exportar funciones para testing (opcional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calcularEmisiones,
        validarFormulario,
        factoresEmision
    };
}