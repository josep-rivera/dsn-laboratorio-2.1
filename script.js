// Configuration object for easy customization
const profileConfig = {
    personal: {
        name: "Josep Rivera",
        title: "Backend Engineer & Software Designer",
        description: "Estudiante de último año de Diseño y Desarrollo de Software basado en Lima, Perú 🇵🇪. Apasionado por crear soluciones web innovadoras y sistemas confiables y escalables.",
        age: "19 años",
        location: "Lima, Perú",
        email: "josepdanton1518@gmail.com",
        phone: "+51 907 717 140",
        aboutText: "Soy un estudiante de último año de Diseño y Desarrollo de Software con base en Lima, Perú. Me apasiona crear soluciones web innovadoras y construir sistemas que sean confiables, escalables y cuidadosamente diseñados. Mi enfoque principal es el desarrollo backend: diseñar e implementar APIs REST, entender la arquitectura de sistemas y trabajar con tecnologías que impulsan aplicaciones listas para producción. Disfruto resolviendo problemas complejos, mejorando el rendimiento y escribiendo código limpio y mantenible. Actualmente, estoy construyendo servicios backend escalables mientras exploro arquitectura en la nube y patrones de microservicios para fortalecer mis habilidades de diseño de sistemas."
    },
    social: {
        linkedin: "https://www.linkedin.com/in/rivera-josep",
        github: "https://github.com/JosepRivera",
        portfolio: "https://portfolio-zeta-five-f7bmxvyh4b.vercel.app/",
        email: "mailto:josepdanton1518@gmail.com"
    },
    skills: [
        {
            name: "Python & FastAPI",
            icon: "fab fa-python",
            level: "Intermedio"
        },
        {
            name: "JavaScript & TypeScript",
            icon: "fab fa-js-square",
            level: "Intermedio"
        },
        {
            name: "Node.js & Express",
            icon: "fab fa-node-js",
            level: "Intermedio"
        },
        {
            name: "Java & Spring Boot",
            icon: "fab fa-java",
            level: "Intermedio"
        },
        {
            name: "Kotlin & Android",
            icon: "fab fa-android",
            level: "Intermedio"
        },
        {
            name: "Dart & Flutter",
            icon: "fab fa-google",
            level: "Intermedio"
        },
        {
            name: "Bases de Datos SQL/NoSQL",
            icon: "fas fa-database",
            level: "Intermedio"
        },
        {
            name: "Docker & DevOps",
            icon: "fab fa-docker",
            level: "Intermedio"
        }
    ],
    experience: [
        {
            title: "Backend Developer",
            company: "Proyectos Académicos y Personales",
            date: "2025 - Presente",
            description: "Desarrollo de APIs REST con Python (FastAPI), Node.js y Spring Boot. Implementación de arquitecturas escalables y microservicios. Trabajo con bases de datos relacionales y NoSQL."
        },
        {
            title: "Full Stack Developer",
            company: "Proyectos Universitarios",
            date: "2024 - 2025",
            description: "Desarrollo de aplicaciones web completas utilizando React, Node.js, Flutter y bases de datos. Implementación de sistemas de autenticación, autorización y APIs REST."
        },
        {
            title: "Estudiante de Software Design & Development",
            company: "Instituto / Universidad",
            date: "2024 - 2026",
            description: "Enfoque en diseño de sistemas, arquitectura de software, patrones de diseño y mejores prácticas de desarrollo. Especialización en backend development y sistemas distribuidos."
        }
    ],
    projects: [
        {
            title: "Tecsup Inventory API",
            description: "Sistema de gestión de inventarios desarrollado con Python y FastAPI. Incluye autenticación JWT, documentación automática con Swagger y base de datos PostgreSQL.",
            image: "https://pbs.twimg.com/profile_images/640984529499516928/mTPwA2Cq_400x400.png",
            tags: ["Python", "FastAPI", "PostgreSQL", "JWT", "Docker"],
            githubUrl: "https://github.com/JosepRivera/tecsup-inventory-api",
            demoUrl: "#"
        },
        {
            title: "Tecsup Inventory Web",
            description: "Frontend para el sistema de inventarios desarrollado con TypeScript y React. Interface moderna y responsiva con gestión de estado avanzada.",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop",
            tags: ["TypeScript", "React", "Tailwind CSS", "Vite"],
            githubUrl: "https://github.com/JosepRivera/tecsup-inventory-web",
            demoUrl: "#"
        },
        {
            title: "Overload API",
            description: "API backend para aplicación de fitness desarrollada con Node.js y TypeScript. Gestión de rutinas de entrenamiento, seguimiento de progreso y sistema de usuarios.",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
            tags: ["Node.js", "TypeScript", "Express", "MongoDB", "JWT"],
            githubUrl: "https://github.com/JosepRivera/overload-api",
            demoUrl: "#"
        },
        {
            title: "Overload App",
            description: "Aplicación móvil de fitness desarrollada con Flutter y Dart. Interfaz intuitiva para tracking de ejercicios y seguimiento de progreso físico.",
            image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=400&h=250&fit=crop",
            tags: ["Flutter", "Dart", "Provider", "HTTP", "Material Design"],
            githubUrl: "https://github.com/JosepRivera/overload-app",
            demoUrl: "#"
        },
        {
            title: "Vota Informado App",
            description: "Aplicación móvil desarrollada con Kotlin para Android. Plataforma educativa sobre procesos electorales y candidatos políticos en Perú.",
            image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=400&h=250&fit=crop",
            tags: ["Kotlin", "Android", "Room", "Retrofit", "Material Design"],
            githubUrl: "https://github.com/JosepRivera/vota-informado-app",
            demoUrl: "#"
        },
        {
            title: "Rivera.dev",
            description: "Mi sitio web personal y portfolio desarrollado con tecnologías modernas. Showcase de proyectos y blog técnico sobre desarrollo de software.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
            tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
            githubUrl: "https://github.com/JosepRivera/rivera.dev",
            demoUrl: "https://portfolio-zeta-five-f7bmxvyh4b.vercel.app/"
        }
    ]
};

// DOM Elements
const elements = {
    navToggle: document.getElementById('nav-toggle'),
    navMenu: document.getElementById('nav-menu'),
    contactForm: document.getElementById('contact-form'),
    skillsGrid: document.getElementById('skills-grid'),
    timeline: document.getElementById('timeline'),
    projectsGrid: document.getElementById('projects-grid')
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    populatePersonalInfo();
    populateSkills();
    populateExperience();
    populateProjects();
    initializeContactForm();
    initializeScrollEffects();
    initializeTypingEffect();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    if (elements.navToggle && elements.navMenu) {
        elements.navToggle.addEventListener('click', function() {
            elements.navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const bars = elements.navToggle.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                bar.style.transform = elements.navMenu.classList.contains('active') 
                    ? `rotate(${index === 1 ? 0 : index === 0 ? 45 : -45}deg) translate(${index === 0 ? 5 : index === 2 ? -5 : 0}px, ${index === 0 ? 5 : index === 2 ? -5 : 0}px)`
                    : 'none';
                bar.style.opacity = elements.navMenu.classList.contains('active') && index === 1 ? '0' : '1';
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            // Remove active class from all links
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            // Add active class to current link
            this.classList.add('active');
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (elements.navMenu.classList.contains('active')) {
                    elements.navMenu.classList.remove('active');
                    // Reset hamburger menu animation
                    const bars = elements.navToggle.querySelectorAll('.bar');
                    bars.forEach((bar, index) => {
                        bar.style.transform = 'none';
                        bar.style.opacity = '1';
                    });
                }
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Navbar background on scroll with Tokyo Night style
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(22, 22, 30, 0.98)';
                navbar.style.borderBottomColor = 'rgba(122, 162, 247, 0.4)';
                navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.7)';
            } else {
                navbar.style.background = 'rgba(26, 27, 38, 0.95)';
                navbar.style.borderBottomColor = 'rgba(122, 162, 247, 0.2)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
            }
        }
    });
}

// Populate personal information
function populatePersonalInfo() {
    const personalElements = {
        'hero-name': profileConfig.personal.name,
        'hero-subtitle': profileConfig.personal.title,
        'hero-description': profileConfig.personal.description,
        'about-text': profileConfig.personal.aboutText,
        'age': profileConfig.personal.age,
        'location': profileConfig.personal.location,
        'email': profileConfig.personal.email,
        'phone': profileConfig.personal.phone,
        'footer-name': profileConfig.personal.name
    };

    Object.entries(personalElements).forEach(([elementId, value]) => {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    });

    // Update social links
    const socialLinks = {
        'linkedin-link': profileConfig.social.linkedin,
        'github-link': profileConfig.social.github,
        'twitter-link': profileConfig.social.twitter,
        'email-link': profileConfig.social.email
    };

    Object.entries(socialLinks).forEach(([elementId, url]) => {
        const element = document.getElementById(elementId);
        if (element) {
            element.setAttribute('href', url);
        }
    });
}

// Populate skills section
function populateSkills() {
    if (!elements.skillsGrid) return;
    
    elements.skillsGrid.innerHTML = '';
    
    profileConfig.skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'skill-item';
        skillElement.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <h3 class="skill-name">${skill.name}</h3>
            <span class="skill-level">${skill.level}</span>
        `;
        elements.skillsGrid.appendChild(skillElement);
        
        // Add animation when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        });
        
        // Set initial animation state
        skillElement.style.transform = 'translateY(30px)';
        skillElement.style.opacity = '0';
        skillElement.style.transition = 'all 0.6s ease';
        
        observer.observe(skillElement);
    });
}

// Populate experience section
function populateExperience() {
    if (!elements.timeline) return;
    
    elements.timeline.innerHTML = '';
    
    profileConfig.experience.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <h3 class="timeline-title">${exp.title}</h3>
                <h4 class="timeline-company">${exp.company}</h4>
                <span class="timeline-date">${exp.date}</span>
                <p class="timeline-description">${exp.description}</p>
            </div>
        `;
        elements.timeline.appendChild(timelineItem);
    });
}

// Populate projects section
function populateProjects() {
    if (!elements.projectsGrid) return;
    
    elements.projectsGrid.innerHTML = '';
    
    profileConfig.projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'project-card';
        
        const tagsHtml = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        
        projectElement.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${tagsHtml}
                </div>
                <div class="project-links">
                    <a href="${project.githubUrl}" class="project-link">
                        <i class="fab fa-github"></i> Código
                    </a>
                    <a href="${project.demoUrl}" class="project-link">
                        <i class="fas fa-external-link-alt"></i> Demo
                    </a>
                </div>
            </div>
        `;
        elements.projectsGrid.appendChild(projectElement);
    });
}

// Initialize contact form (removed since we don't have contact section)
function initializeContactForm() {
    // Contact form removed
    return;
}

// Initialize scroll effects
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Add scroll animations to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// Typing effect for hero title
function initializeTypingEffect() {
    const heroName = document.getElementById('hero-name');
    if (!heroName) return;
    
    const name = profileConfig.personal.name;
    heroName.textContent = '';
    
    let index = 0;
    function typeWriter() {
        if (index < name.length) {
            heroName.textContent += name.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 1000);
}

// Utility function to update profile configuration
function updateProfile(newConfig) {
    Object.assign(profileConfig, newConfig);
    
    // Re-populate all sections
    populatePersonalInfo();
    populateSkills();
    populateExperience();
    populateProjects();
}

// Function to add new skill
function addSkill(name, icon, level) {
    profileConfig.skills.push({ name, icon, level });
    populateSkills();
}

// Function to add new experience
function addExperience(title, company, date, description) {
    profileConfig.experience.push({ title, company, date, description });
    populateExperience();
}

// Function to add new project
function addProject(title, description, image, tags, githubUrl, demoUrl) {
    profileConfig.projects.push({ title, description, image, tags, githubUrl, demoUrl });
    populateProjects();
}

// Export functions for external use
window.ProfilePortfolio = {
    updateProfile,
    addSkill,
    addExperience,
    addProject,
    getConfig: () => profileConfig
};