const fs = require('fs');

const servicesHTML = `
      <section id="services" class="relative w-full h-screen overflow-hidden bg-bg">
        <!-- Canvas Three.js -->
        <canvas id="services-canvas" class="absolute inset-0 w-full h-full z-0 pointer-events-none"></canvas>
        
        <!-- Línea animada -->
        <div id="service-line" class="absolute h-[1px] bg-accent z-10 pointer-events-none mix-blend-screen hidden md:block" style="transform-origin: left center; transform: scaleX(0);"></div>
        
        <div class="absolute top-10 left-6 md:top-16 md:left-12 z-50 pointer-events-none mix-blend-difference">
            <span class="font-mono text-sm tracking-widest text-white/50">(02)</span>
            <h2 class="title-display text-accent text-[18vw] md:text-[10vw] leading-[0.85] mt-2">SERVICIOS.</h2>
        </div>

        <!-- Contenedor scroll de servicios -->
        <div id="services-scroll-container" class="relative z-20 w-full h-full flex items-center justify-center pointer-events-none">
          <div class="services-wrapper relative w-full h-full max-w-[1920px] mx-auto px-6 md:px-24">
            
            <div class="service-item absolute top-1/2 left-6 md:left-24 -translate-y-1/2 w-[85%] md:w-1/2 opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4">PROJECT MANAGEMENT</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Control del Caos. Planificación y optimización.</p>
            </div>
            
            <div class="service-item absolute top-1/2 right-6 md:right-24 -translate-y-1/2 w-[85%] md:w-1/2 text-left md:text-right opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4">DIRECCIÓN CREATIVA</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Diseño de Universos. Narrativas conceptuales.</p>
            </div>
            
            <div class="service-item absolute top-1/2 left-6 md:left-24 -translate-y-1/2 w-[85%] md:w-1/2 opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4 break-words">PRODUCCIÓN AUDIOVISUAL</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Captura Cruda. Cinematografía táctil.</p>
            </div>

            <div class="service-item absolute top-1/2 right-6 md:right-24 -translate-y-1/2 w-[85%] md:w-1/2 text-left md:text-right opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4">POSPRODUCCIÓN</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Alquimia Visual. Montaje, VFX y colorimetría.</p>
            </div>

            <div class="service-item absolute top-1/2 left-6 md:left-24 -translate-y-1/2 w-[85%] md:w-1/2 opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4">ANIMACIÓN</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Dinamismo Puro. Cinesis 2D y 3D.</p>
            </div>

            <div class="service-item absolute top-1/2 right-6 md:right-24 -translate-y-1/2 w-[85%] md:w-1/2 text-left md:text-right opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4">DISEÑO</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Arquitectura Gráfica. Identidades de alto contraste.</p>
            </div>

            <div class="service-item absolute top-1/2 left-6 md:left-24 -translate-y-1/2 w-[85%] md:w-1/2 opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4 break-words">INTEGRACIÓN DE IA</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Síntesis Neural. Automatización inteligente.</p>
            </div>

            <div class="service-item absolute top-1/2 right-6 md:right-24 -translate-y-1/2 w-[85%] md:w-1/2 text-left md:text-right opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4 break-words">COMPOSICIÓN MUSICAL</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Diseño Sonoro. Frecuencias crudas.</p>
            </div>

            <div class="service-item absolute top-1/2 left-6 md:left-24 -translate-y-1/2 w-[85%] md:w-1/2 opacity-0 pointer-events-auto">
              <h3 class="title-display text-4xl md:text-7xl text-white mb-2 md:mb-4 break-words">EXPERIENCIAS INTERACTIVAS</h3>
              <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">Multimedia Real-Time. WebAR y TouchDesigner.</p>
            </div>
          </div>
        </div>
      </section>
`;

let html = fs.readFileSync('index.html', 'utf-8');

// Replace everything between <section id="services" ...> and </section>
const servicesRegex = /<section id="services"[\s\S]*?<\/section>/;
html = html.replace(servicesRegex, servicesHTML.trim());

fs.writeFileSync('index.html', html);
console.log('Replaced HTML');
