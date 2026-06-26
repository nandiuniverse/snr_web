import fs from "fs";

let html = fs.readFileSync("index.html", "utf-8");

// ADD REEL
const reelSection = `
      <!-- Section 01.5: Reel -->
      <section id="reel" class="mt-32 md:mt-48 relative parallax-container">
        <!-- Full width video container breaking out of parent padding using margin hack to avoid transform conflict with GSAP -->
        <div class="w-screen relative ml-[calc(50%-50vw)] gs-reveal">
          <div class="w-full aspect-video relative parallax-img overflow-hidden">
            <iframe src="https://www.youtube.com/embed/YmZ7g_G-ndw?autoplay=1&mute=1&loop=1&playlist=YmZ7g_G-ndw&controls=0&modestbranding=1&rel=0" title="snrlab. Reel" class="absolute top-0 left-0 w-full h-full pointer-events-none" frameborder="0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" decoding="async"></iframe>
          </div>
        </div>
      </section>
`;

html = html.replace(/(\s*<\!-- Section 02: Servicios -->\s*){1,2}<section id="services"/, reelSection + "\n      <!-- Section 02: Servicios -->\n      <section id=\"services\"");

// REORDER SCRIPTS
const cpStart = html.indexOf('// --- CODROPS STAGGERED 3D GRID & MARQUEE --- //');
const snStart = html.indexOf('// --- THREEJS Y GSAP PARA SECCIÓN SERVICIOS ---');
const snEnd = html.indexOf('// Contact Form Submission');

if (cpStart !== -1 && snStart !== -1 && snEnd !== -1) {
    const servicesJS = html.substring(snStart, snEnd);
    html = html.substring(0, snStart) + "\n      " + html.substring(snEnd);
    
    // Find cpStart again since string changed
    const newCpStart = html.indexOf('// --- CODROPS STAGGERED 3D GRID & MARQUEE --- //');
    html = html.substring(0, newCpStart) + servicesJS + "\n      " + html.substring(newCpStart);
}

fs.writeFileSync("index.html", html);
console.log("FIXED");
