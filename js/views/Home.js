/**
 * Home View Module - Refactored Layout
 */
export const render = () => {
    return `
        <div class="section-container">
            <div class="desktop-left-half readable-overlay animate-fade-in">
                <div class="badge-pill mb-6">
                    SENIOR FRONTEND DEVELOPER
                </div>
                
                <h1 class="text-[clamp(3.5rem,8vw,6rem)] font-black leading-[0.9] tracking-tighter mb-4 text-white">
                    Fap<span class="text-primary">Cod</span>
                </h1>
                
                <h2 class="text-xl md:text-2xl text-slate-400 font-light mb-8 max-w-md leading-relaxed">
                    Experto en <span class="text-white font-semibold">Creative Coding</span> y arquitecturas web de alto impacto visual.
                </h2>
                
                <div class="flex flex-col sm:flex-row gap-4 mt-4">
                    <a href="#Proyectos" class="btn-premium">
                        VER PROYECTOS
                        <span class="material-symbols-outlined ml-2">rocket_launch</span>
                    </a>
                    <a href="#Contacto" class="px-8 py-4 rounded-xl border border-white/10 hover:border-primary/40 transition-all font-bold text-center">
                        CONTACTO
                    </a>
                </div>
            </div>
            
            <!-- Floating Indicator -->
            <div class="absolute bottom-24 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 opacity-30">
                <span class="text-[10px] tracking-[0.5em] uppercase">Scroll</span>
                <div class="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent"></div>
            </div>
        </div>
    `;
};

export const init = () => {
    console.log('--- [Home] Rendered with Architectural Layout ---');
};
