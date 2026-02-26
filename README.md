# 🌐 Cyber-Portfolio SPA | Antonio Piñin Ato (FapCod)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![CSS3](https://img.shields.io/badge/CSS3-Modern_Layout-blue?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-orange?style=for-the-badge&logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)

---

<p align="center">
  <img src="./assets/preview.png" alt="Portfolio Preview" width="800px" style="border-radius: 20px; border: 1px solid rgba(19, 236, 236, 0.2);">
</p>
<p align="center">
  <img src="./assets/preview1.png" alt="Portfolio Preview" width="800px" style="border-radius: 20px; border: 1px solid rgba(19, 236, 236, 0.2);">
</p>

## 🚀 El Proyecto: Enfoque "Native First"

Este no es otro portafolio hecho con plantillas de React o Next.js. Este proyecto es una **Single Page Application (SPA)** construida íntegramente en **Vanilla JavaScript**, diseñada para demostrar el dominio total sobre el DOM, la gestión de memoria y el rendimiento web extremo. 

Como Líder Técnico y especialista en datos, mi objetivo fue crear una experiencia inmersiva que combine una arquitectura limpia (Clean Architecture) con una estética **Cyberpunk Minimalista**, sin sacrificar la velocidad de carga ni la accesibilidad.

---

## ✨ Características Principales (Features)

*   **⚡ Arquitectura SPA Custom**: Router dinámico basado en hash y promesas. Inyección de vistas asíncronas sin recargas de página, emulando la fluidez de un framework moderno en solo unos pocos KBs.
*   **🌀 Creative Coding con Three.js**: Fondo 3D interactivo utilizando `PointsCloud`, `PlaneGeometry` con ruido de Perlin y post-procesamiento `UnrealBloomPass` para ese resplandor neón característico.
*   **📂 Integración con GitHub API**: Consumo en tiempo real de mis repositorios públicos. Las tarjetas de proyectos se generan dinámicamente, detectando lenguajes y colores de forma automática.
*   **💎 UI Glassmorphism Premium**: Diseño basado en capas de cristal sutiles con `backdrop-filter`, sombras suaves y tipografía optimizada para lectura técnica.
*   **📐 Safe Centering & Layout**: Implementación avanzada de CSS Grid y Flexbox con sistemas de "áreas de seguridad" para garantizar que el contenido nunca colisione con la interfaz de usuario en ningún dispositivo.

---

## 🛠️ Stack Tecnológico

### 🧠 Core & Logic
*   **Vanilla JavaScript (ES6+)**: Gestión de estado, ruteo y lógica de negocio.
*   **Fetch API**: Comunicación asíncrona con servicios externos.

### 🎨 Visual & Layout
*   **CSS3 Moderno**: Variables CSS (Themes), Flexbox, Grid y Animaciones Keyframe.
*   **Glassmorphism**: Estética de transparencias y blurs de alto rendimiento.

### 🎥 Renderizado 3D
*   **Three.js**: Motor principal de renderizado WebGL.
*   **Bloom Post-processing**: Efectos de luz neón sobre el wireframe.

---

## 📂 Arquitectura de Carpetas

La estructura del proyecto sigue principios de modularidad y separación de responsabilidades:

```bash
PortafolioFapCod/
├── css/
│   └── global.css          # Diseño atómico, variables y layout global
├── js/
│   ├── main.js             # Punto de entrada y orquestador SPA
│   ├── router.js           # Lógica de navegación y carga de vistas
│   ├── three-scene.js      # Motor de fondo 3D modular
│   └── views/              # Controladores JS para cada sección
├── views/                  # Plantillas HTML inyectables (Home, Proyectos, etc.)
├── assets/                 # Imágenes, iconos y recursos multimedia
└── index.html              # Contenedor principal de la aplicación
```

---

## 🛠️ Instalación y Ejecución Local

Este proyecto es **Zero Dependencies**. No necesitas `npm install` ni configurar entornos pesados.

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/FapCod/PortafolioFapCod.git
    ```
2.  **Abre el proyecto:**
    Puedes abrir `index.html` directamente en tu navegador. Sin embargo, para que el router y el fetch funcionen correctamente (evitando errores de CORS y File System), se recomienda usar un servidor local.
3.  **Uso Recomendado:**
    Si usas VS Code, instala la extensión **Live Server**, haz clic derecho en `index.html` y selecciona **"Open with Live Server"**.

---

## 🤝 Contacto y Comunidad

¿Interesado en mi trabajo o en colaborar? ¡Conectemos!

*   **LinkedIn:** [linkedin.com/in/frankpa/](https://www.linkedin.com/in/frankpa/)
*   **YouTube:** [@FapCod](https://www.youtube.com/@FapCod) - Contenido sobre arquitectura y desarrollo full stack.
*   **Email:** [frankpininwork@gmail.com](mailto:frankpininwork@gmail.com)

---
<p align="center">
  Diseñado con ❤️ por <b>FapCod</b> | 2026
</p>
