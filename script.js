// Three.js Background Particles Setup
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i+=3) {
        // Spread particles widely
        posArray[i] = (Math.random() - 0.5) * 20;
        posArray[i+1] = (Math.random() - 0.5) * 20;
        posArray[i+2] = (Math.random() - 0.5) * 15;
        
        // Gold / White mix
        const isGold = Math.random() > 0.5;
        colorArray[i] = isGold ? 0.83 : 1.0; // R
        colorArray[i+1] = isGold ? 0.68 : 1.0; // G
        colorArray[i+2] = isGold ? 0.21 : 1.0; // B
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.03,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.02;

        // Interactive camera movement
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// GSAP Animations Setup
const initGSAP = () => {
    gsap.registerPlugin(ScrollTrigger);

    // 3D Text Scatter Animation for Hero Title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const lines = heroTitle.innerHTML.split('<br>');
        heroTitle.innerHTML = '';
        lines.forEach((line, lineIndex) => {
            const chars = line.split('');
            chars.forEach(char => {
                if(char === ' ' || char === '&nbsp;') {
                    heroTitle.innerHTML += '&nbsp;';
                } else {
                    heroTitle.innerHTML += `<span class="char" style="display:inline-block; transform-style: preserve-3d;">${char}</span>`;
                }
            });
            if(lineIndex < lines.length - 1) {
                heroTitle.innerHTML += '<br>';
            }
        });

        gsap.from('.hero-title .char', {
            duration: 2.5,
            opacity: 0,
            scale: 0.1,
            y: () => Math.random() * 600 - 300,
            x: () => Math.random() * 600 - 300,
            z: () => Math.random() * 800 - 400,
            rotationX: () => Math.random() * 720 - 360,
            rotationY: () => Math.random() * 720 - 360,
            rotationZ: () => Math.random() * 360 - 180,
            ease: 'expo.out',
            stagger: 0.03,
            delay: 0.5
        });
    }

    gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8
    });

    gsap.from('.hero-cta .btn', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 1.2
    });

    // Scroll Animations for Sections
    const sections = document.querySelectorAll('.glass-panel, .category-card, .feature-item');
    
    sections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Navbar Blur on Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.8)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.5)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3D Tilt Effect for Cards
    const tiltElements = document.querySelectorAll('.3d-tilt');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            el.style.transition = 'transform 0.5s ease';
        });
        
        el.addEventListener('mouseenter', () => {
            el.style.transition = 'none';
        });
    });
};

// Theme Toggle Logic
const initThemeToggle = () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const iconPath = toggleBtn.querySelector('path');

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem('theme');
    } catch(e) {
        console.warn('localStorage not available on file:// protocol');
    }

    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        iconPath.setAttribute('d', 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z');
    }

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');

        try {
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        } catch(e) {}

        if (isLight) {
            iconPath.setAttribute('d', 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z');
        } else {
            iconPath.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
        }
    });
};

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initGSAP();
    initThemeToggle();
});
