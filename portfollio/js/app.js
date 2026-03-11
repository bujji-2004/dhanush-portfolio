// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Animation
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

gsap.set(cursor, { xPercent: -50, yPercent: -50 });
gsap.set(cursorFollower, { xPercent: -50, yPercent: -50 });

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let cursorX = mouseX, cursorY = mouseY;
let followerX = mouseX, followerY = mouseY;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Cursor tick
gsap.ticker.add(() => {
    cursorX += (mouseX - cursorX) * 0.5;
    cursorY += (mouseY - cursorY) * 0.5;
    
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    
    gsap.set(cursor, { x: cursorX, y: cursorY });
    gsap.set(cursorFollower, { x: followerX, y: followerY });
});

// Hover effect for links and buttons
const interactables = document.querySelectorAll('a, button, .interactive-card');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorFollower, { scale: 1.5, borderColor: '#8a2be2', duration: 0.3, backgroundColor: 'rgba(138, 43, 226, 0.1)' });
        gsap.to(cursor, { scale: 0.5, backgroundColor: '#8a2be2', duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorFollower, { scale: 1, borderColor: '#00f0ff', duration: 0.3, backgroundColor: 'transparent' });
        gsap.to(cursor, { scale: 1, backgroundColor: '#00f0ff', duration: 0.3 });
    });
});

// Initial Load Animation
const tl = gsap.timeline();

const revealTexts = document.querySelectorAll('.reveal-text');
revealTexts.forEach((text, i) => {
    gsap.fromTo(text, 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.1 + (i * 0.1) }
    );
});

gsap.fromTo('.reveal-fade', 
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.6 }
);


// Section Scroll Animations

// About Section
gsap.from('.about-text', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 80%',
    },
    x: -50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.about-visual', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 80%',
    },
    x: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    delay: 0.2
});

// Skills Section (Stagger grid items beautifully)
gsap.from('.category-header', {
    scrollTrigger: {
        trigger: '.skills-section',
        start: 'top 80%'
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: 'power3.out'
});

const techGrids = document.querySelectorAll('.tech-grid');
techGrids.forEach((grid, i) => {
    gsap.from(grid.children, {
        scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.2)'
    });
});

// Resume Section
gsap.from('.resume-column', {
    scrollTrigger: {
        trigger: '.resume',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

gsap.from('.timeline-item, .cert-item', {
    scrollTrigger: {
        trigger: '.resume-grid',
        start: 'top 75%',
    },
    scale: 0.95,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power2.out',
    delay: 0.3
});

// Projects Section
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.project-grid',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Contact Section
gsap.from('.contact-wrapper', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

/* ==================================================
   DATA NETWORK BACKGROUND ANIMATION
================================================== */
const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    
    update() {
        if(this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if(this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        
        this.x += this.directionX;
        this.y += this.directionY;
        
        // Add subtle mouse interaction
        let dx = mouseX - this.x;
        let dy = mouseY - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
            // slightly move away from mouse
            this.x -= dx * 0.02;
            this.y -= dy * 0.02;
        }

        this.draw();
    }
}

function initCanvas() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 10000; 
    
    for(let i=0; i<numberOfParticles; i++) {
        let size = (Math.random() * 2) + 0.5;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2; 
        let directionY = (Math.random() * 0.4) - 0.2;
        let color = 'rgba(0, 240, 255, 0.4)'; 
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateCanvas() {
    requestAnimationFrame(animateCanvas);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    
    for(let i=0; i<particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

function connect() {
    let opacityValue = 1;
    for(let a=0; a<particlesArray.length; a++) {
        for(let b=a; b<particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                           ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            
            if(distance < (canvas.width/8) * (canvas.height/8)) {
                opacityValue = 1 - (distance/18000);
                if (opacityValue < 0) opacityValue = 0;
                ctx.strokeStyle = `rgba(138, 43, 226, ${opacityValue * 0.25})`; 
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

window.addEventListener('resize', () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    initCanvas();
});

initCanvas();
animateCanvas();

// Parallax background
gsap.to('#network-canvas', {
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

/* ==================================================
   RESUME MODAL LOGIC
================================================== */
const openResumeBtn = document.getElementById('open-resume-btn');
const closeResumeBtn = document.getElementById('close-resume');
const resumeModal = document.getElementById('resume-modal');

if(openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        resumeModal.classList.add('active');
        lenis.stop(); // Prevent scrolling while modal is open
    });

    closeResumeBtn.addEventListener('click', () => {
        resumeModal.classList.remove('active');
        lenis.start(); // Re-enable scrolling
    });

    // Close on clicking outside the modal content
    resumeModal.addEventListener('click', (e) => {
        if(e.target === resumeModal) {
            resumeModal.classList.remove('active');
            lenis.start();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && resumeModal.classList.contains('active')) {
            resumeModal.classList.remove('active');
            lenis.start();
        }
    });
}
