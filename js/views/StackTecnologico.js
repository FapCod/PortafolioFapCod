/**
 * Tech Stack View Module - Refactored Layout
 */
export const render = () => {
    return `
        <div class="section-container">
            <div class="desktop-left-half readable-overlay">
                <div class="badge-pill mb-4">MY ARSENAL</div>
                <h2 class="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight">Stack<br/><span class="text-primary">Tecnológico</span></h2>
                
                <p class="text-slate-400 mb-8 max-w-md leading-relaxed">
                    Especializado en tecnologías que combinan alto rendimiento y una estética visual imponente.
                </p>

                <div class="grid grid-cols-2 gap-4">
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                        <span class="text-primary font-bold block mb-1">Frontend</span>
                        <p class="text-xs text-slate-400">React, Next.js, Three.js, GSAP</p>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                        <span class="text-primary font-bold block mb-1">Languages</span>
                        <p class="text-xs text-slate-400">TypeScript, GLSL (Shaders), Node.js</p>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                        <span class="text-primary font-bold block mb-1">Design</span>
                        <p class="text-xs text-slate-400">Figma, Blender, Framer Motion</p>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                        <span class="text-primary font-bold block mb-1">Ops</span>
                        <p class="text-xs text-slate-400">Vercel, Docker, Git Architecture</p>
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const init = () => {
    console.log('--- [Stack] Rendered with Architectural Layout ---');
};
