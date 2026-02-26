/**
 * Experience View Module - Refactored Layout
 */
export const render = () => {
    return `
        <div class="section-container">
            <div class="readable-overlay experience-list">
                <div class="badge-pill mb-6">TRAYECTORIA</div>
                <h2 class="text-4xl md:text-6xl font-black mb-12 text-white">Mi Experiencia</h2>

                <div class="space-y-12">
                    <!-- Item 1 -->
                    <div class="experience-item border-l-2 border-primary/20 pl-8 relative">
                        <div class="absolute size-4 bg-primary rounded-full -left-[9px] top-0 shadow-[0_0_10px_var(--primary)]"></div>
                        <div class="mb-2">
                            <span class="text-primary font-bold tracking-widest text-xs uppercase">2023 - Presente</span>
                            <h3 class="text-2xl font-bold text-white mt-1">Senior Frontend Architect</h3>
                            <p class="text-slate-500 font-medium">Global Tech Solutions</p>
                        </div>
                        <p class="text-slate-400">
                            Liderando el desarrollo de interfaces de alta complejidad utilizando arquitecturas modulares en React y Next.js. Implementación de sistemas de diseño escalables y optimización de rendimiento WebGL.
                        </p>
                    </div>

                    <!-- Item 2 -->
                    <div class="experience-item border-l-2 border-primary/20 pl-8 relative">
                        <div class="absolute size-4 bg-white/10 rounded-full -left-[9px] top-0"></div>
                        <div class="mb-2">
                            <span class="text-slate-500 font-bold tracking-widest text-xs uppercase">2021 - 2023</span>
                            <h3 class="text-2xl font-bold text-white mt-1">Mid Creative Developer</h3>
                            <p class="text-slate-500 font-medium">Digital Craft Studio</p>
                        </div>
                        <p class="text-slate-400">
                            Desarrollo de experiencias inmersivas para marcas internacionales, integrando animaciones complejas con GSAP y experimentos 3D con Three.js.
                        </p>
                    </div>

                    <!-- Item 3 -->
                    <div class="experience-item border-l-2 border-primary/20 pl-8 relative">
                        <div class="absolute size-4 bg-white/10 rounded-full -left-[9px] top-0"></div>
                        <div class="mb-2">
                            <span class="text-slate-500 font-bold tracking-widest text-xs uppercase">2019 - 2021</span>
                            <h3 class="text-2xl font-bold text-white mt-1">Junior Web Developer</h3>
                            <p class="text-slate-500 font-medium">Start-up Innovations</p>
                        </div>
                        <p class="text-slate-400">
                            Construcción de aplicaciones web SPAs eficientes y mantenimiento de bases de datos relacionales en entornos ágiles.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const init = () => {
    console.log('--- [Experiencia] Rendered with Professional Typography ---');
};
