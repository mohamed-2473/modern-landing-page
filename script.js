// Projects data for creative studio
const projects = [
  {
    title: "Ethereal Kingdoms",
    category: "Digital Art",
    description:
      "Epic fantasy concept art series featuring mystical landscapes and otherworldly creatures for an upcoming video game.",
    technologies: [
      "Digital Painting",
      "Concept Art",
      "Photoshop",
      "Character Design",
    ],
    features: ["Fantasy Worlds", "Character Design", "Environmental Art"],
    icon: "🏰",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "NeuroLink Mobile App",
    category: "UI/UX",
    description:
      "Futuristic mobile interface design for a brain-computer interface app with intuitive gesture controls.",
    technologies: ["Figma", "Prototyping", "User Research", "Motion Design"],
    features: ["Gesture Controls", "Dark UI", "Accessibility"],
    icon: "🧠",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Cosmic Drift",
    category: "3D Art",
    description:
      "Stunning 3D space environments and spacecraft designs for a sci-fi animated short film.",
    technologies: ["Blender", "Cinema 4D", "3D Modeling", "Animation"],
    features: ["3D Animation", "Space Scenes", "Lighting Effects"],
    icon: "🚀",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Aurora Brand Identity",
    category: "Branding",
    description:
      "Complete brand identity design for a sustainable energy company including logo, guidelines, and marketing materials.",
    technologies: ["Illustrator", "InDesign", "Brand Strategy", "Typography"],
    features: ["Logo Design", "Brand Guidelines", "Marketing Assets"],
    icon: "⚡",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Dragon's Lair Chronicles",
    category: "Digital Art",
    description:
      "Character designs and illustrations for a fantasy book series featuring dragons and medieval warriors.",
    technologies: [
      "Digital Painting",
      "Character Design",
      "Illustration",
      "Procreate",
    ],
    features: ["Character Art", "Book Illustrations", "Fantasy Theme"],
    icon: "🐉",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "StreamFlow Dashboard",
    category: "UI/UX",
    description:
      "Modern dashboard design for a data analytics platform with complex data visualization components.",
    technologies: [
      "Sketch",
      "Data Visualization",
      "Prototyping",
      "User Testing",
    ],
    features: ["Data Viz", "Modern UI", "Real-time Updates"],
    icon: "📊",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Neon City",
    category: "3D Art",
    description:
      "Cyberpunk cityscape with neon lighting effects and futuristic architecture for a music video.",
    technologies: ["Blender", "Substance Painter", "Lighting", "Rendering"],
    features: ["Cyberpunk Style", "Neon Effects", "City Design"],
    icon: "🌆",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "EcoVibe Branding",
    category: "Branding",
    description:
      "Organic and eco-friendly brand identity for a sustainable lifestyle brand with earthy design elements.",
    technologies: ["Brand Design", "Packaging", "Typography", "Color Theory"],
    features: ["Eco-Friendly", "Organic Design", "Packaging"],
    icon: "🌱",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Mythical Beasts Collection",
    category: "Digital Art",
    description:
      "Series of detailed digital paintings featuring legendary creatures from various mythologies.",
    technologies: [
      "Digital Painting",
      "Creature Design",
      "Photoshop",
      "Concept Art",
    ],
    features: ["Creature Design", "Mythology", "High Detail"],
    icon: "🦄",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "QuantumPay Wallet",
    category: "UI/UX",
    description:
      "Cryptocurrency wallet app design with advanced security features and intuitive trading interface.",
    technologies: ["Mobile Design", "Security UX", "Fintech", "Prototyping"],
    features: ["Crypto Trading", "Security Focus", "Mobile First"],
    icon: "💰",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Stellar Observatory",
    category: "3D Art",
    description:
      "Detailed 3D model and animation of a futuristic space observatory with rotating mechanisms.",
    technologies: ["3D Modeling", "Animation", "Texturing", "Lighting"],
    features: ["Mechanical Animation", "Space Theme", "Detailed Modeling"],
    icon: "🔭",
    github: null,
    demo: "#",
    backend: null,
  },
  {
    title: "Artisan Coffee Co.",
    category: "Branding",
    description:
      "Artisanal coffee brand identity with hand-drawn elements and warm, inviting color palette.",
    technologies: [
      "Hand Lettering",
      "Package Design",
      "Brand Identity",
      "Illustration",
    ],
    features: ["Hand-drawn Style", "Coffee Theme", "Warm Colors"],
    icon: "☕",
    github: null,
    demo: "#",
    backend: null,
  },
];

// Create particles
function createParticles() {
  const particlesContainer = document.getElementById("particles");
  const particleCount = 80;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 20 + "s";
    particle.style.animationDuration = Math.random() * 10 + 15 + "s";
    particlesContainer.appendChild(particle);
  }
}

// Navigation scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Update active nav link
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Render projects
function renderProjects(projectsToShow = projects) {
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = "";

  projectsToShow.forEach((project, index) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";
    projectCard.style.animationDelay = `${index * 0.1}s`;

    projectCard.innerHTML = `
                    <div class="project-header">
                        <div class="project-icon">${project.icon}</div>
                        <div>
                            <div class="project-title">${project.title}</div>
                            <div class="project-category">${
                              project.category
                            }</div>
                        </div>
                    </div>
                    <p class="project-description">${project.description}</p>
                    <div class="project-features">
                        <h4>Key Features:</h4>
                        <div class="feature-tags">
                            ${project.features
                              .map(
                                (feature) =>
                                  `<span class="feature-tag">${feature}</span>`
                              )
                              .join("")}
                        </div>
                    </div>
                    <div class="project-tech">
                        <h4>Tools & Skills:</h4>
                        <div class="tech-tags">
                            ${project.technologies
                              .map(
                                (tech) =>
                                  `<span class="tech-tag">${tech}</span>`
                              )
                              .join("")}
                        </div>
                    </div>
                    <div class="project-links">
                        ${
                          project.demo
                            ? `<a href="${project.demo}" target="_blank" class="project-link">
                            <i class="fas fa-eye"></i> View Work
                        </a>`
                            : ""
                        }
                        <a href="#contact" class="project-link">
                            <i class="fas fa-envelope"></i> Inquire
                        </a>
                    </div>
                `;

    projectsGrid.appendChild(projectCard);
  });
}

// Filter projects
function filterProjects(category) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  renderProjects(filteredProjects);
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up");
    }
  });
}, observerOptions);

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  renderProjects();

  // Observe sections for animations
  document.querySelectorAll(".section").forEach((section) => {
    observer.observe(section);
  });

  // Observe project cards
  setTimeout(() => {
    document.querySelectorAll(".project-card").forEach((card) => {
      observer.observe(card);
    });
  }, 100);
});

// Add mouse trail effect
document.addEventListener("mousemove", (e) => {
  const trail = document.createElement("div");
  trail.style.position = "fixed";
  trail.style.left = e.clientX + "px";
  trail.style.top = e.clientY + "px";
  trail.style.width = "4px";
  trail.style.height = "4px";
  trail.style.background = "rgba(102, 126, 234, 0.6)";
  trail.style.borderRadius = "50%";
  trail.style.pointerEvents = "none";
  trail.style.zIndex = "999";
  trail.style.animation = "fadeOut 1s ease-out forwards";

  document.body.appendChild(trail);

  setTimeout(() => {
    trail.remove();
  }, 1000);
});

// Add CSS for mouse trail fadeout
const style = document.createElement("style");
style.textContent = `
            @keyframes fadeOut {
                0% {
                    opacity: 1;
                    transform: scale(1);
                }
                100% {
                    opacity: 0;
                    transform: scale(0);
                }
            }
        `;
document.head.appendChild(style);

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Initialize typing effect after page load
setTimeout(() => {
  const heroTitle = document.querySelector(".hero-title");
  const originalText = heroTitle.textContent;
  typeWriter(heroTitle, originalText, 80);
}, 500);
