// EcoViajes - JavaScript Principal Ultra Simple
console.log("🌿 EcoViajes JS - INICIANDO...");

// === DIAGNÓSTICO INICIAL ===
console.log("🔍 Verificando estado inicial...");

function solucionBotones() {
  console.log("🚀 EJECUTANDO SOLUCIÓN BOTONES...");

  // 1. Buscar botones
  const botones = document.querySelectorAll(".btn-ver-paquetes");
  console.log("📦 Botones encontrados:", botones.length);

  if (botones.length === 0) {
    console.error("❌ NO SE ENCONTRARON BOTONES");
    console.log("Buscando cualquier botón en destination-card...");
    const todosBotones = document.querySelectorAll(".destination-card .btn");
    console.log("Botones totales en destinos:", todosBotones.length);
    return;
  }

  // 2. SOLUCIÓN MÁS SIMPLE: onclick directo
  botones.forEach((boton, index) => {
    console.log(`✅ Configurando botón ${index + 1}`);

    // Método más directo - reemplazar completamente
    const nuevoBoton = document.createElement("button");
    nuevoBoton.className = "btn btn-ver-paquetes";
    nuevoBoton.innerHTML = '<i class="fas fa-eye"></i> Ver Paquetes';
    nuevoBoton.style.marginTop = "1rem";
    nuevoBoton.style.cursor = "pointer";

    // Evento directo y simple
    nuevoBoton.onclick = function (e) {
      console.log("🎯 ¡BOTÓN FUNCIONA!");
      e.preventDefault();
      e.stopPropagation();

      const card = this.closest(".destination-card");
      const destino = card.querySelector("h3").textContent;
      console.log("📍 Destino:", destino);

      // Llamar función inmediata
      abrirModalPaquetes(destino);
    };

    // Reemplazar el botón original
    boton.parentNode.replaceChild(nuevoBoton, boton);
  });

  console.log("✅ TODOS LOS BOTONES CONFIGURADOS");
}

// Función ULTRA SIMPLE para abrir modal
function abrirModalPaquetes(destino) {
  console.log("📦 Abriendo modal para:", destino);

  // Datos simples
  const paquetes = {
    "Costa Rica": ["Aventura Ecológica - $899", "Experiencia Premium - $1,299"],
    Noruega: ["Fiordos Nórdicos - $1,299"],
    Rusia: ["Aventura en la Taiga - $1,599", "Cultura Rusa - $1,899"],
  };

  const paquetesDestino = paquetes[destino] || ["Próximamente disponibles"];

  // Crear modal simple
  const modal = document.createElement("div");
  modal.id = "modal-simple";
  modal.innerHTML = `
        <div style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:10000;">
            <div style="background:white; padding:2rem; border-radius:10px; max-width:400px; width:90%; text-align:center;">
                <h2 style="color:#2e8b57;">Paquetes ${destino}</h2>
                <div style="text-align:left; margin:1rem 0;">
                    ${paquetesDestino.map((p) => `<p>• ${p}</p>`).join("")}
                </div>
                <button onclick="cerrarModal()" style="background:#2e8b57; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer; margin:5px;">
                    Cerrar
                </button>
                <button onclick="solicitarInfo('${destino}')" style="background:#ff7f50; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer; margin:5px;">
                    Solicitar Info
                </button>
            </div>
        </div>
    `;

  document.body.appendChild(modal);
}

// Función para cerrar modal
function cerrarModal() {
  const modal = document.getElementById("modal-simple");
  if (modal) modal.remove();
}

// Función para solicitar información
function solicitarInfo(destino) {
  console.log("📞 Solicitando info para:", destino);
  cerrarModal();

  // Ir a contacto
  const contacto = document.getElementById("contacto");
  if (contacto) {
    contacto.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      const mensaje = document.getElementById("mensaje");
      if (mensaje) {
        mensaje.value = `Hola, me interesa obtener información sobre los paquetes disponibles para ${destino}.`;
        mensaje.focus();
      }
    }, 500);
  }
}

// === INICIALIZACIÓN GARANTIZADA ===

// Método 1: Cuando el DOM está listo
document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM CARGADO");
  solucionBotones();
});

// Método 2: Cuando TODO está cargado
window.addEventListener("load", function () {
  console.log("🚀 PÁGINA COMPLETA");
  solucionBotones();
});

// Método 3: Después de varios segundos por si acaso
setTimeout(solucionBotones, 1000);
setTimeout(solucionBotones, 3000);
setTimeout(solucionBotones, 5000);

// === FUNCIONES DE DEBUG ===

// Función para probar manualmente
window.probarBotones = function () {
  console.log("🔧 PROBANDO BOTONES MANUALMENTE...");
  const botones = document.querySelectorAll(".btn-ver-paquetes");
  console.log("Botones encontrados:", botones.length);

  botones.forEach((boton, index) => {
    console.log(`Botón ${index + 1}:`, {
      texto: boton.textContent,
      clases: boton.className,
      html: boton.outerHTML,
    });
  });

  solucionBotones();
};

// Función para forzar clic
window.forzarClic = function (index = 0) {
  const botones = document.querySelectorAll(".btn-ver-paquetes");
  if (botones[index]) {
    console.log("🔄 FORZANDO CLIC...");
    botones[index].click();
  }
};

console.log("✅ ECOVIAJES JS LISTO - Esperando inicialización...");
