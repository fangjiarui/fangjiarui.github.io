/**
 * Main JavaScript for Jiarui Fang's Personal Website
 * Features: 3D particle background, scroll animations, interactive effects
 */

// ============================================
// 3D Particle Background with Three.js
// ============================================
class ParticleBackground {
    constructor() {
        this.container = document.getElementById('canvas-container');
        if (!this.container) return;
        
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        this.particles = null;
        this.particlePositions = [];
        this.mouseX = 0;
        this.mouseY = 0;
        
        this.init();
    }
    
    init() {
        // Setup renderer
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
        
        // Setup camera
        this.camera.position.z = 50;
        
        // Create particles
        this.createParticles();
        
        // Create connections
        this.createConnections();
        
        // Add event listeners
        this.addEventListeners();
        
        // Start animation
        this.animate();
    }
    
    createParticles() {
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        const colorPalette = [
            new THREE.Color(0x00f3ff), // Neon blue
            new THREE.Color(0xb829dd), // Neon purple
            new THREE.Color(0xff006e), // Neon pink
        ];
        
        for (let i = 0; i < particleCount; i++) {
            // Position
            positions[i * 3] = (Math.random() - 0.5) * 100;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
            
            // Store original position
            this.particlePositions.push({
                x: positions[i * 3],
                y: positions[i * 3 + 1],
                z: positions[i * 3 + 2],
            });
            
            // Color
            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
            size: 0.8,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
        });
        
        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }
    
    createConnections() {
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.15,
        });
        
        const lineGeometry = new THREE.BufferGeometry();
        const linePositions = new Float32Array(100 * 3 * 2); // Max 100 lines
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
        lineGeometry.setDrawRange(0, 0);
        
        this.lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        this.scene.add(this.lines);
    }
    
    updateConnections() {
        const positions = this.particles.geometry.attributes.position.array;
        const linePositions = this.lines.geometry.attributes.position.array;
        let lineIndex = 0;
        const maxDistance = 20;
        const maxConnections = 3;
        
        for (let i = 0; i < positions.length / 3; i++) {
            let connections = 0;
            for (let j = i + 1; j < positions.length / 3 && connections < maxConnections; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                
                if (distance < maxDistance) {
                    linePositions[lineIndex++] = positions[i * 3];
                    linePositions[lineIndex++] = positions[i * 3 + 1];
                    linePositions[lineIndex++] = positions[i * 3 + 2];
                    linePositions[lineIndex++] = positions[j * 3];
                    linePositions[lineIndex++] = positions[j * 3 + 1];
                    linePositions[lineIndex++] = positions[j * 3 + 2];
                    connections++;
                }
            }
        }
        
        this.lines.geometry.setDrawRange(0, lineIndex / 3);
        this.lines.geometry.attributes.position.needsUpdate = true;
    }
    
    addEventListeners() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        
        // Resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Rotate particles slowly
        if (this.particles) {
            this.particles.rotation.y += 0.0005;
            this.particles.rotation.x += 0.0002;
            
            // Mouse interaction
            this.particles.rotation.y += this.mouseX * 0.0005;
            this.particles.rotation.x += this.mouseY * 0.0005;
        }
        
        // Update connections
        this.updateConnections();
        
        this.renderer.render(this.scene, this.camera);
    }
}

// ============================================
// Scroll Animations with GSAP
// ============================================
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        gsap.registerPlugin(ScrollTrigger);
        
        // Hero text reveal
        gsap.from('#hero .scroll-reveal > *', {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
        });
        
        // Section reveals
        const sections = document.querySelectorAll('.scroll-reveal');
        sections.forEach((section) => {
            gsap.fromTo(section, 
                { 
                    y: 50, 
                    opacity: 0 
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });
        
        // Parallax effect for cards
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach((card) => {
            gsap.to(card, {
                y: -20,
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            });
        });
    }
}

// ============================================
// Navigation
// ============================================
class Navigation {
    constructor() {
        this.nav = document.querySelector('nav');
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        this.init();
    }
    
    init() {
        // Scroll event
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Smooth scroll for nav links
        this.navLinks.forEach((link) => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }
    
    handleScroll() {
        const scrollY = window.scrollY;
        
        // Show/hide nav background
        if (scrollY > 100) {
            this.nav.classList.add('nav-visible');
        } else {
            this.nav.classList.remove('nav-visible');
        }
        
        // Active section highlighting
        this.sections.forEach((section) => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                this.navLinks.forEach((link) => {
                    link.classList.remove('text-neon-blue');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('text-neon-blue');
                    }
                });
            }
        });
    }
    
    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth',
            });
        }
    }
}

// ============================================
// Initialize everything when DOM is ready
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle background
    new ParticleBackground();
    
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize navigation
    new Navigation();
    
    // Add loaded class to body for initial animations
    document.body.classList.add('loaded');
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Refresh ScrollTrigger on resize
        ScrollTrigger.refresh();
    }, 250);
});
