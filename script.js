document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // --- Mobile Navigation Drawer Engine ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const menuIcon = menuToggle.querySelector("i");

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const isOpen = navMenu.classList.contains("open");
        
        // Toggle menu and close icons smoothly
        if (isOpen) {
            menuIcon.setAttribute("data-lucide", "x");
        } else {
            menuIcon.setAttribute("data-lucide", "menu");
        }
        lucide.createIcons();
    });

    // Close menu when clicking outside or on links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuIcon.setAttribute("data-lucide", "menu");
            lucide.createIcons();
        });
    });

    // --- Scroll Indicators & Controls ---
    const scrollProgress = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // 1. Progress Bar Update
        const progress = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = `${progress}%`;

        // 2. Back to Top Visibility
        if (scrollTop > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

        // 3. Active Navigation Tracking
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollTop >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // --- Intersection Observer (Fade-In & Skills Animation) ---
    const appearanceOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                
                // Trigger skills fill animation specifically
                if (entry.target.classList.contains("skills-category")) {
                    const progressFills = entry.target.querySelectorAll(".progress-fill");
                    progressFills.forEach(fill => {
                        fill.style.width = fill.getAttribute("style").split(":")[1];
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, appearanceOptions);

    document.querySelectorAll(".fade-in, .skills-category").forEach(element => {
        appearanceObserver.observe(element);
    });

    // --- Mock GitHub Contribution Generator ---
    const cellsGrid = document.querySelector(".cells-grid");
    if (cellsGrid) {
        for (let i = 0; i < 160; i++) {
            const span = document.createElement("span");
            const randomChance = Math.random();
            
            // Weight random levels to approximate real coding patterns
            if (randomChance > 0.85) span.classList.add("lvl-4");
            else if (randomChance > 0.7) span.classList.add("lvl-3");
            else if (randomChance > 0.5) span.classList.add("lvl-2");
            else if (randomChance > 0.3) span.classList.add("lvl-1");
            
            cellsGrid.appendChild(span);
        }
    }
});