import fs from "fs";

let html = fs.readFileSync("index.html", "utf-8");

const servicesRegex = /<section id="services"[\s\S]*?<\/section>/;
const servicesNew = `      <!-- Section 02: Servicios -->
      <section id="services" class="relative w-full h-screen overflow-hidden bg-bg">
        <canvas id="services-canvas" class="absolute inset-0 w-full h-full z-0 pointer-events-none"></canvas>
        <div class="absolute top-10 left-6 md:top-16 md:left-12 z-50 pointer-events-none mix-blend-difference">
          <span class="font-mono text-sm tracking-widest text-white/50">(02)</span>
          <h2 class="title-display text-accent text-[18vw] md:text-[10vw] leading-[0.85] mt-2">SERVICIOS.</h2>
        </div>
        <div id="service-line" class="absolute h-[1px] bg-accent z-10 pointer-events-none hidden md:block" style="opacity: 0.5;"></div>
        <div id="services-pinned-container" class="relative z-20 w-full h-full flex items-center justify-center">
        </div>
      </section>`;

html = html.replace(servicesRegex, servicesNew);

const scriptInsertionPoint = "initContactWebGL();";
const threeJsScript = `
      // --- THREEJS Y GSAP PARA SECCIÓN SERVICIOS ---
      function initServicesWebGL() {
        const container = document.getElementById("services");
        const canvas = document.getElementById("services-canvas");
        if (!container || !canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.z = 6;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const dirLight = new THREE.DirectionalLight(0xffffff, 2);
        dirLight.position.set(2, 2, 2);
        scene.add(dirLight);

        const greenLight = new THREE.PointLight(0x16d957, 5, 10);
        greenLight.position.set(-2, 0, 2);
        scene.add(greenLight);

        const greenLight2 = new THREE.PointLight(0x16d957, 5, 10);
        greenLight2.position.set(2, -2, 2);
        scene.add(greenLight2);

        const geometry = new THREE.IcosahedronGeometry(1.5, 12);
        const posAttribute = geometry.attributes.position;
        const vertexData = [];
        for (let i = 0; i < posAttribute.count; i++) {
          vertexData.push({
            x: posAttribute.getX(i),
            y: posAttribute.getY(i),
            z: posAttribute.getZ(i),
          });
        }

        const material = new THREE.MeshPhysicalMaterial({
          color: 0x111111,
          metalness: 0.2,
          roughness: 0.05,
          transmission: 0.95,
          ior: 1.5,
          thickness: 1.0,
          emissive: 0x16d957,
          emissiveIntensity: 0.15,
          wireframe: false
        });

        const shape = new THREE.Mesh(geometry, material);
        scene.add(shape);

        const lineGeom = new THREE.BufferGeometry();
        const lineMat = new THREE.LineBasicMaterial({ color: 0x16d957, transparent: true, opacity: 0.25 });
        const lineMesh = new THREE.LineSegments(lineGeom, lineMat);
        scene.add(lineMesh);

        let time = 0;
        let speedMultiplier = 1;
        let targetX = 0;

        const resize = () => {
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        };
        window.addEventListener("resize", resize);

        let isVisible = false;
        const observer = new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
        });
        observer.observe(container);

        const render = () => {
          requestAnimationFrame(render);
          if (!isVisible) return;

          time += 0.01 * speedMultiplier;
          speedMultiplier = THREE.MathUtils.lerp(speedMultiplier, 1, 0.03); 
          shape.position.x = THREE.MathUtils.lerp(shape.position.x, targetX, 0.05);
          lineMesh.position.x = shape.position.x;

          shape.rotation.y += 0.002 * speedMultiplier;
          shape.rotation.x += 0.001 * speedMultiplier;
          lineMesh.rotation.copy(shape.rotation);

          const positions = geometry.attributes.position.array;
          const linePositions = [];
          
          for (let i = 0; i < vertexData.length; i++) {
            const v = vertexData[i];
            
            const noise = Math.sin(v.x * 2 + time) * Math.cos(v.y * 2.5 + time) * Math.sin(v.z * 1.5 + time);
            
            const displacement = noise * 0.15;
            const newX = v.x + v.x * displacement;
            const newY = v.y + v.y * displacement;
            const newZ = v.z + v.z * displacement;
            
            positions[i * 3] = newX;
            positions[i * 3 + 1] = newY;
            positions[i * 3 + 2] = newZ;

            if (i % 24 === 0) {
              linePositions.push(newX, newY, newZ);
              linePositions.push(newX * (1.2 + displacement), newY * (1.2 + displacement), newZ * (1.2 + displacement));
            }
          }
          
          geometry.attributes.position.needsUpdate = true;
          lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
          
          geometry.computeVertexNormals();

          renderer.render(scene, camera);
        };
        render();

        const servicesData = [
          { title: "PROJECT MANAGEMENT", desc: "Control del Caos. Planificación y optimización.", align: "left" },
          { title: "DIRECCIÓN CREATIVA", desc: "Diseño de Universos. Narrativas conceptuales.", align: "right" },
          { title: "PRODUCCIÓN AUDIOVISUAL", desc: "Captura Cruda. Cinematografía táctil.", align: "left" },
          { title: "POSPRODUCCIÓN", desc: "Alquimia Visual. Montaje, VFX y colorimetría.", align: "right" },
          { title: "ANIMACIÓN", desc: "Dinamismo Puro. Cinesis 2D y 3D.", align: "left" },
          { title: "DISEÑO", desc: "Arquitectura Gráfica. Identidades de alto contraste.", align: "right" },
          { title: "INTEGRACIÓN DE IA", desc: "Síntesis Neural. Automatización inteligente.", align: "left" },
          { title: "COMPOSICIÓN MUSICAL", desc: "Diseño Sonoro. Frecuencias crudas.", align: "right" },
          { title: "EXPERIENCIAS INTERACTIVAS", desc: "Multimedia Real-Time. WebAR y TouchDesigner.", align: "left" }
        ];

        const pContainer = document.getElementById('services-pinned-container');
        const servicesWrapper = document.createElement('div');
        servicesWrapper.className = "w-full max-w-[1920px] mx-auto px-6 md:px-12 xl:px-32 h-full relative";
        pContainer.appendChild(servicesWrapper);

        const items = [];
        servicesData.forEach((s) => {
          const el = document.createElement('div');
          // Text starts invisible and translated down
          el.className = \`service-item absolute top-[40%] md:top-1/2 -translate-y-1/2 w-full md:w-[50%] lg:w-[40%] \${s.align === 'left' ? 'left-6 md:left-12' : 'right-6 md:right-12'} pointer-events-auto opacity-0 translate-y-16\`;
          el.style.textAlign = s.align;
          
          el.innerHTML = \`
            <h3 class="title-display text-5xl md:text-7xl lg:text-8xl text-white mb-2 md:mb-4 leading-[0.85]">\${s.title}</h3>
            <p class="font-mono text-accent text-xs md:text-sm uppercase tracking-widest leading-relaxed">\${s.desc}</p>
          \`;
          servicesWrapper.appendChild(el);
          items.push(el);
        });

        const line = document.getElementById('service-line');

        // Main timeline for the pinned section
        const mm = gsap.matchMedia();
        let tl;
        mm.add("(min-width: 768px)", () => {
             tl = gsap.timeline({
                scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=" + (servicesData.length * 150) + "%", // long scroll
                pin: true,
                scrub: 1,
                anticipatePin: 1
                }
            });

            // Animate each item
            items.forEach((item, i) => {
                const isLeft = servicesData[i].align === 'left';
                
                // Entra
                tl.to(item, {
                    y: "-50%",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    onStart: () => {
                        speedMultiplier = 6.0;
                        targetX = isLeft ? 2.0 : -2.0;

                        // Position line dynamically
                        // Needs to be positioned relative to the container and the text
                        if(isLeft) {
                           gsap.set(line, { left: "45%", right: "auto", width: "15%", top: "50%", transformOrigin: "left center", scaleX: 0 });
                        } else {
                           gsap.set(line, { right: "45%", left: "auto", width: "15%", top: "50%", transformOrigin: "right center", scaleX: 0 });
                        }

                        gsap.to(line, { scaleX: 1, duration: 0.8, ease: "power3.out" });
                    },
                    onReverseComplete: () => {
                         speedMultiplier = 6.0;
                         if(i > 0) {
                            targetX = servicesData[i-1].align === 'left' ? 2.0 : -2.0;
                         } else {
                            targetX = 0;
                         }
                    }
                }, i === 0 ? 0 : "+=1.0");

                // Permanece visible 1 segundo extra
                tl.to({}, { duration: 1 });

                // Sale hacia arriba
                tl.to(item, {
                    y: "-150%",
                    opacity: 0,
                    duration: 1.5,
                    ease: "power2.in",
                    onStart: () => {
                        gsap.to(line, { scaleX: 0, duration: 0.4 });
                    }
                });
            });
        });
        
        mm.add("(max-width: 767px)", () => {
             tl = gsap.timeline({
                scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=" + (servicesData.length * 100) + "%", // shorter scroll on mobile
                pin: true,
                scrub: 1,
                anticipatePin: 1
                }
            });

            // Animate each item
            items.forEach((item, i) => {
                // Entra
                tl.to(item, {
                    y: "-50%",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    onStart: () => {
                        speedMultiplier = 6.0;
                        targetX = 0; // Center shape on mobile always
                    }
                }, i === 0 ? 0 : "+=0.5");

                tl.to({}, { duration: 1 }); // Wait

                tl.to(item, {
                    y: "-150%",
                    opacity: 0,
                    duration: 1.5,
                    ease: "power2.in"
                });
            });
        });

      }
      initServicesWebGL();
`;

html = html.replace(scriptInsertionPoint, scriptInsertionPoint + "\n" + threeJsScript);
fs.writeFileSync("new_index.html", html);
console.log("SUCCESS");
