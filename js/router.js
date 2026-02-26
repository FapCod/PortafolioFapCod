/**
 * SPA Router for FapCod Portfolio
 * Corregido para Case Sensitivity (PascalCase) y Carga Segura Initial
 */
export class Router {
    constructor(routes) {
        this.routes = routes;
        this.appContainer = document.getElementById('app');
        this.navLinks = document.querySelectorAll('.nav-link');

        if (!this.appContainer) {
            console.error('--- [Router] ERROR: No se encontró el contenedor #app ---');
            return;
        }

        console.log('--- [Router] Inicializando Sistema de Navegación PascalCase ---');
        this.init();
    }

    init() {
        try {
            window.addEventListener('hashchange', () => {
                const rawHash = window.location.hash.slice(1);
                console.log(`--- [Router] Hash Detectado: ${rawHash} ---`);
                this.handleRoute();
            });

            // CARGA INICIAL: Forzar Home si el hash está vacío
            if (!window.location.hash || window.location.hash === '#') {
                console.log('--- [Router] Hash vacío detectado. Redirigiendo a #Home ---');
                window.location.hash = '#Home';
            } else {
                this.handleRoute();
            }

        } catch (error) {
            console.error('--- [Router] Error Fatal en Inicialización ---', error);
        }
    }

    async handleRoute() {
        // Normalizamos el hash a PascalCase según la configuración de rutas
        const rawHash = window.location.hash.slice(1);

        // Mapeo automático de nombres si el usuario escribe en minúsculas por accidente
        const routesMap = {
            'home': 'Home',
            'experiencia': 'Experiencia',
            'proyectos': 'Proyectos',
            'stack': 'StackTecnologico',
            'contacto': 'Contacto'
        };

        let viewName = rawHash;
        if (routesMap[rawHash.toLowerCase()]) {
            viewName = routesMap[rawHash.toLowerCase()];
        }

        const route = this.routes[viewName];

        console.log(`--- [Router] Intentando inyectar vista: [${viewName}] ---`);

        if (route) {
            try {
                this.updateActiveNav(viewName);
                this.appContainer.classList.add('view-hidden');

                // IMPORTANTE: Manejo de errores en la carga del módulo (equivalente al "fetch ok")
                console.log(`--- [Router] Cargando módulo: ./views/${viewName}.js ---`);
                const viewModule = await route.load().catch(err => {
                    throw new Error(`No se pudo cargar el archivo ./views/${viewName}.js. Verifica que exista y respete PascalCase.`);
                });

                if (!viewModule || !viewModule.render) {
                    throw new Error(`El módulo [${viewName}] no exporta una función render().`);
                }

                setTimeout(() => {
                    this.appContainer.innerHTML = viewModule.render();
                    console.log(`--- [Router] Vista [${viewName}] Inyectada con éxito ---`);

                    if (viewModule.init) {
                        try {
                            viewModule.init();
                        } catch (e) {
                            console.error(`--- [Router] Error en init() de la vista [${viewName}] ---`, e);
                        }
                    }

                    this.appContainer.classList.remove('view-hidden');
                    window.dispatchEvent(new CustomEvent('viewChanged', { detail: viewName }));
                }, 300);

            } catch (error) {
                console.error(`--- [Router] ERROR CRÍTICO cargando vista [${viewName}] ---`, error);
                this.appContainer.innerHTML = `
                    <div class="flex flex-col items-center justify-center min-h-[50vh] p-10 text-center">
                        <h1 style="color:#ff5555; font-size: 2rem; font-weight: bold;">Error cargando la vista [${viewName}]</h1>
                        <p class="mt-4 text-slate-400">Verifica la consola para más detalles técnicos.</p>
                        <p class="text-xs mt-2 font-mono text-red-400">${error.message}</p>
                        <button onclick="window.location.hash='#Home'" class="mt-6 px-4 py-2 bg-primary text-background-dark rounded-lg font-bold">Volver al Inicio</button>
                    </div>
                `;
                this.appContainer.classList.remove('view-hidden');
            }
        } else {
            console.warn(`--- [Router] Vista no definida: ${viewName}. Redirigiendo... ---`);
            window.location.hash = '#Home';
        }
    }

    updateActiveNav(activeView) {
        // Buscamos coincidencia exacta o por data-view
        this.navLinks.forEach(link => {
            const linkView = link.getAttribute('data-view');
            const isActive = linkView === activeView || link.getAttribute('href') === `#${activeView}`;
            link.classList.toggle('text-primary', isActive);
            link.classList.toggle('text-slate-500', !isActive);
        });
    }
}
