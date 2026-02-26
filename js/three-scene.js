import * as THREE from 'three';

/**
 * Persistent Three.js Background: Binary Rain System
 * Refined for Extreme Elegance (Ultra-slow movement)
 */
class ThreeScene {
    constructor() {
        this.canvas = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.particles0 = null;
        this.particles1 = null;
        this.isInitialized = false;

        // Rain configuration
        this.columns = 100;
        this.particlesPerColumn = 40;
        this.speedArray = [];
    }

    init() {
        if (this.isInitialized) return;

        try {
            console.log('--- [Three.js] Final Refinement: Binary Rain (Ultra-Slow) ---');
            this.canvas = document.getElementById('bg-canvas');
            if (!this.canvas) throw new Error('Canvas not found');

            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            this.camera.position.z = 10;

            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                antialias: true,
                alpha: true
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // Create Textures for both 0 and 1
            const texture0 = this.createBinaryTexture('0');
            const texture1 = this.createBinaryTexture('1');

            // Setup Particles in Columns
            const count = this.columns * this.particlesPerColumn;
            const pos0 = [], pos1 = [];
            this.speedArray = new Float32Array(this.columns);

            for (let c = 0; c < this.columns; c++) {
                const x = (Math.random() - 0.5) * 40;
                const z = (Math.random() - 0.5) * 20;
                const speed = 0.002 + Math.random() * 0.006;
                this.speedArray[c] = speed;

                for (let p = 0; p < this.particlesPerColumn; p++) {
                    const y = (Math.random() - 0.5) * 40;
                    // Randomly assign to pos0 or pos1
                    if (Math.random() > 0.5) {
                        pos0.push(x, y, z);
                    } else {
                        pos1.push(x, y, z);
                    }
                }
            }

            const material0 = new THREE.PointsMaterial({
                size: 0.4, map: texture0, transparent: true, opacity: 0.7,
                color: 0x13ecec, blending: THREE.AdditiveBlending, depthWrite: false
            });
            const material1 = new THREE.PointsMaterial({
                size: 0.4, map: texture1, transparent: true, opacity: 0.7,
                color: 0x13ecec, blending: THREE.AdditiveBlending, depthWrite: false
            });

            const geo0 = new THREE.BufferGeometry();
            geo0.setAttribute('position', new THREE.Float32BufferAttribute(pos0, 3));
            this.particles0 = new THREE.Points(geo0, material0);

            const geo1 = new THREE.BufferGeometry();
            geo1.setAttribute('position', new THREE.Float32BufferAttribute(pos1, 3));
            this.particles1 = new THREE.Points(geo1, material1);

            this.scene.add(this.particles0);
            this.scene.add(this.particles1);

            window.addEventListener('resize', () => this.onResize());
            this.isInitialized = true;
            this.animate();
        } catch (error) {
            console.error('--- [Three.js] Binary Rain Init Failed ---', error);
        }
    }

    createBinaryTexture(char) {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0)';
        ctx.fillRect(0, 0, 128, 128);
        ctx.font = 'bold 80px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(char, 64, 64);
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }

    onResize() {
        if (!this.isInitialized) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        if (!this.isInitialized) return;
        requestAnimationFrame(() => this.animate());

        [this.particles0, this.particles1].forEach(points => {
            if (!points) return;
            const positions = points.geometry.attributes.position.array;
            for (let i = 1; i < positions.length; i += 3) {
                // Approximate speed for ultra-slow effect across all points
                positions[i] -= 0.005;
                if (positions[i] < -20) positions[i] = 20;
            }
            points.geometry.attributes.position.needsUpdate = true;
            points.rotation.y += 0.0001;
        });

        this.renderer.render(this.scene, this.camera);
    }

    updateForView(viewName) {
        if (!this.isInitialized) return;
        console.log(`--- [Three.js] View changed to: ${viewName} ---`);
    }
}

export const threeScene = new ThreeScene();
