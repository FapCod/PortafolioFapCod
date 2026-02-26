/**
 * FapCod SPA Main Controller
 * Tech Lead Version: Decoupled & Fail-Safe
 */

// 1. Alerta de Protocolo (CORS) - Siempre al inicio
if (window.location.protocol === 'file:') {
    alert("Error Crítico: Estás abriendo el proyecto localmente (file://). \n\nDebes usar un servidor local (como Live Server) para que los módulos y fetch funcionen.");
}

// 2. Importación corregida (Estamos dentro de /js/, así que es ./three-scene.js)
import { threeScene } from './three-scene.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("--- [FapCod] Iniciando SPA Decoupled... ---");

    const appContainer = document.getElementById('app');

    /**
     * Función de Carga de Vistas (Blindada con Timeout)
     * @param {string} viewName - PascalCase (Home, Experiencia, etc.)
     */
    async function navigate(viewName) {
        console.log(`--- [Router] Iniciando carga de: ./${viewName}.html ---`);

        // Timer de seguridad: 3 segundos
        const timeoutId = setTimeout(() => {
            appContainer.innerHTML = `
                <div style="padding:50px; text-align:center;">
                    <h1 style="color: #ff0000; font-size: 2.5rem; font-weight: 800; text-shadow: 0 0 10px rgba(255,0,0,0.5);">
                        ERROR DE CARGA: Timeout excedido (3s)
                    </h1>
                    <p style="color: white; margin-top: 20px;">
                        No se pudo obtener la vista <strong>${viewName}.html</strong> a tiempo. 
                        Verifica que el archivo exista y que el Live Server sea accesible.
                    </p>
                    <button onclick="location.reload()" style="margin-top:20px; padding:10px 20px; background:#13ecec; color:black; font-weight:bold; border:none; border-radius:5px; cursor:pointer;">
                        Reintentar
                    </button>
                </div>
            `;
            console.error(`--- [Router] TIMEOUT excedido para ${viewName} ---`);
        }, 3000);

        try {
            // Actualizar UI de navegación
            document.querySelectorAll('.nav-link').forEach(link => {
                const linkView = link.getAttribute('data-view');
                if (linkView === viewName) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });

            // Iniciar fetch (Ruta corregida a PascalCase, ahora en carpeta views/)
            const response = await fetch(`./views/${viewName}.html`);

            // Cancelar el timer de seguridad si el fetch respondió
            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`Error 404: No se encontró el archivo ./${viewName}.html`);
            }

            const html = await response.text();

            // Inyectar contenido (Buscamos <main> o inyectamos todo el body)
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const content = doc.querySelector('main') || doc.body;

            // Transición suave
            appContainer.classList.add('view-hidden');
            setTimeout(async () => {
                appContainer.innerHTML = content.innerHTML;
                appContainer.classList.remove('view-hidden');
                console.log(`--- [Router] Vista [${viewName}] renderizada ---`);

                // 4. Inicializar Lógica Específica del Módulo (si existe)
                try {
                    const modulePath = `./views/${viewName}.js`;
                    const viewModule = await import(modulePath);
                    if (viewModule && typeof viewModule.init === 'function') {
                        viewModule.init();
                    }
                } catch (err) {
                    console.log(`--- [Router] Sin lógica JS para la vista: ${viewName} ---`);
                }

                // Sincronizar con Three.js
                window.dispatchEvent(new CustomEvent('viewChanged', { detail: viewName }));
            }, 100);

        } catch (error) {
            clearTimeout(timeoutId);
            console.error(`--- [Router] Error Fatal: ${error.message} ---`);

            appContainer.innerHTML = `
                <div style="padding:50px; text-align:center;">
                    <h1 style="color: #ff3333; font-size: 2rem; font-weight: bold; text-shadow: 0 0 15px rgba(255,0,0,0.3);">
                        Error de Inyección: [${viewName}]
                    </h1>
                    <p style="color: #ffaaaa; margin-top: 20px; font-family: monospace; background: rgba(0,0,0,0.5); padding: 10px; border-left: 4px solid red;">
                        ${error.message}
                    </p>
                </div>
            `;
        }
    }

    // 3. INICIALIZACIÓN DECOUPLED (Independiente)

    // Proceso A: Cargar Home inmediatamente
    setTimeout(() => {
        const initialView = window.location.hash.slice(1) || 'Home';
        navigate(initialView);
    }, 0);

    // Proceso B: Inicializar Three.js sin bloquear el hilo principal
    setTimeout(() => {
        try {
            console.log("--- [Three.js] Inicializando escena en segundo plano... ---");
            threeScene.init();
        } catch (e) {
            console.error("Error al inicializar Three.js:", e);
        }
    }, 100);

    // 4. Listeners de Navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const view = e.currentTarget.getAttribute('data-view');
            if (view) {
                window.location.hash = view; // Esto dispara hashchange
            }
        });
    });

    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1) || 'Home';
        navigate(hash);
    });
});
