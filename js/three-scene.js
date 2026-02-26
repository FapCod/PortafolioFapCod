import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/**
 * Hybrid Three.js Background Engine
 * Features: 
 * 1. Cyber Grid (Perlin Noise Plane) - Used for Home, Projects, Contact
 * 2. Binary Rain (0s and 1s Falling) - Used for Experience, Tech Stack
 */
class ThreeScene {
    constructor() {
        this.canvas = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.composer = null;
        this.isInitialized = false;
        this.clock = new THREE.Clock();

        // Scene Modes
        this.modes = { GRID: 'grid', BINARY: 'binary' };
        this.currentMode = this.modes.GRID;

        // Cyber Grid Components
        this.gridPoints = null;
        this.gridLines = null;
        this.gridGeometry = null;

        // Binary Rain Components
        this.binaryPoints0 = null;
        this.binaryPoints1 = null;

        // Interaction
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;
    }

    init() {
        if (this.isInitialized) return;

        try {
            console.log('--- [Three.js] Initializing Hybrid Background Engine ---');
            this.canvas = document.getElementById('bg-canvas');
            if (!this.canvas) throw new Error('Canvas not found');

            // 1. Scene & Camera Setup
            this.scene = new THREE.Scene();
            this.scene.fog = new THREE.FogExp2(0x0a1111, 0.02);
            this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            this.camera.position.z = 25;

            // 2. Renderer Setup
            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                antialias: true,
                alpha: true
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.toneMapping = THREE.ReinhardToneMapping;

            // 3. Post-Processing (Bloom)
            const renderScene = new RenderPass(this.scene, this.camera);
            const bloomPass = new UnrealBloomPass(
                new THREE.Vector2(window.innerWidth, window.innerHeight),
                1.3, // Bloom strength
                0.4, // Radius
                0.85 // Threshold
            );

            this.composer = new EffectComposer(this.renderer);
            this.composer.addPass(renderScene);
            this.composer.addPass(bloomPass);

            // 4. Lighting
            const pLight1 = new THREE.PointLight(0x13ecec, 50, 100);
            pLight1.position.set(10, 10, 10);
            this.scene.add(pLight1);

            const pLight2 = new THREE.PointLight(0xa855f7, 30, 100);
            pLight2.position.set(-10, -10, 10);
            this.scene.add(pLight2);

            // 5. Initialize Groups
            this.createCyberGrid();
            this.createBinaryRain();

            // 6. Set Initial Visibility
            this.updateVisibility();

            // 7. Event Listeners
            window.addEventListener('resize', () => this.onResize());
            window.addEventListener('mousemove', (e) => this.onMouseMove(e));
            window.addEventListener('viewChanged', (e) => this.updateForView(e.detail));

            this.isInitialized = true;
            this.animate();
        } catch (error) {
            console.error('--- [Three.js] Init Failed ---', error);
        }
    }

    createCyberGrid() {
        const size = 60;
        const divisions = 40;
        this.gridGeometry = new THREE.PlaneGeometry(size, size, divisions, divisions);

        const pointMaterial = new THREE.PointsMaterial({
            color: 0x13ecec, size: 0.15, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
        });

        this.gridPoints = new THREE.Points(this.gridGeometry, pointMaterial);
        this.gridPoints.rotation.x = -Math.PI / 2.5;
        this.gridPoints.position.y = -10;
        this.scene.add(this.gridPoints);

        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x13ecec, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending
        });

        this.gridLines = new THREE.LineSegments(new THREE.WireframeGeometry(this.gridGeometry), lineMaterial);
        this.gridLines.rotation.x = -Math.PI / 2.5;
        this.gridLines.position.y = -10.05;
        this.scene.add(this.gridLines);
    }

    createBinaryRain() {
        const texture0 = this.createCharTexture('0');
        const texture1 = this.createCharTexture('1');

        const count = 2000;
        const pos0 = [], pos1 = [];

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 60;
            const y = (Math.random() - 0.5) * 60;
            const z = (Math.random() - 0.5) * 30;

            if (Math.random() > 0.5) pos0.push(x, y, z);
            else pos1.push(x, y, z);
        }

        const material0 = new THREE.PointsMaterial({
            size: 0.9, map: texture0, transparent: true, opacity: 0.6,
            color: 0x13ecec, blending: THREE.AdditiveBlending, depthWrite: false
        });
        const material1 = new THREE.PointsMaterial({
            size: 0.9, map: texture1, transparent: true, opacity: 0.6,
            color: 0x13ecec, blending: THREE.AdditiveBlending, depthWrite: false
        });

        const geo0 = new THREE.BufferGeometry();
        geo0.setAttribute('position', new THREE.Float32BufferAttribute(pos0, 3));
        this.binaryPoints0 = new THREE.Points(geo0, material0);

        const geo1 = new THREE.BufferGeometry();
        geo1.setAttribute('position', new THREE.Float32BufferAttribute(pos1, 3));
        this.binaryPoints1 = new THREE.Points(geo1, material1);

        this.scene.add(this.binaryPoints0);
        this.scene.add(this.binaryPoints1);
    }

    createCharTexture(char) {
        const canvas = document.createElement('canvas');
        canvas.width = 128; canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'white';
        ctx.font = 'bold 80px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(char, 64, 64);
        return new THREE.CanvasTexture(canvas);
    }

    updateVisibility() {
        const isGrid = this.currentMode === this.modes.GRID;

        if (this.gridPoints) this.gridPoints.visible = isGrid;
        if (this.gridLines) this.gridLines.visible = isGrid;

        if (this.binaryPoints0) this.binaryPoints0.visible = !isGrid;
        if (this.binaryPoints1) this.binaryPoints1.visible = !isGrid;
    }

    onMouseMove(event) {
        this.targetX = (event.clientX - window.innerWidth / 2) * 0.01;
        this.targetY = (event.clientY - window.innerHeight / 2) * 0.01;
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        if (!this.isInitialized) return;
        requestAnimationFrame(() => this.animate());
        const time = this.clock.getElapsedTime();

        // Parallax Interaction
        this.mouseX += (this.targetX - this.mouseX) * 0.05;
        this.mouseY += (this.targetY - this.mouseY) * 0.05;

        if (this.currentMode === this.modes.GRID) {
            this.animateGrid(time);
        } else {
            this.animateBinary(time);
        }

        this.composer.render();
    }

    animateGrid(time) {
        const positions = this.gridGeometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            const z = Math.sin(positions[i] * 0.2 + time) * Math.cos(positions[i + 1] * 0.2 + time) * 2;
            positions[i + 2] = z;
        }
        this.gridGeometry.attributes.position.needsUpdate = true;
        this.gridLines.geometry = new THREE.WireframeGeometry(this.gridGeometry);

        this.gridPoints.rotation.z = this.mouseX * 0.1;
        this.gridPoints.rotation.y = this.mouseY * 0.1;
        this.gridLines.rotation.z = this.mouseX * 0.1;
        this.gridLines.rotation.y = this.mouseY * 0.1;
    }

    animateBinary() {
        [this.binaryPoints0, this.binaryPoints1].forEach(points => {
            if (!points) return;
            const positions = points.geometry.attributes.position.array;
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] -= 0.02; // Very slow fall
                if (positions[i] < -30) positions[i] = 30;
            }
            points.geometry.attributes.position.needsUpdate = true;
            points.rotation.y += 0.0002;
            points.rotation.z = this.mouseX * 0.05;
        });
    }

    updateForView(viewName) {
        if (!this.isInitialized) return;

        const oldMode = this.currentMode;
        if (viewName === 'Experiencia' || viewName === 'StackTecnologico') {
            this.currentMode = this.modes.BINARY;
            this.camera.position.z = 30; // Further back for rain
        } else {
            this.currentMode = this.modes.GRID;
            this.camera.position.z = 25;
        }

        if (oldMode !== this.currentMode) {
            console.log(`--- [Three.js] Switching mode to: ${this.currentMode} ---`);
            this.updateVisibility();
        }
    }
}

export const threeScene = new ThreeScene();
