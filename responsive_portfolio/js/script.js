document.addEventListener('DOMContentLoaded', () => {
    /* ------------------------------
       DOM Elements
    ------------------------------ */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navIndicator = document.querySelector('.nav-indicator');
    const sections = document.querySelectorAll('section');

    /* ------------------------------
       Dark Mode Logic
    ------------------------------ */
    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');

    // Apply saved theme or default to light
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerHTML = '☀️'; // Sun icon for dark mode
    } else {
        themeToggleBtn.innerHTML = '🌙'; // Moon icon for light mode
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerHTML = '🌙';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerHTML = '☀️';
        }
        // Force update color of indicator after theme switch
        // (CSS handles it via variables, but useful if we had inline styles)
    });

    /* ------------------------------
       Mobile Menu
    ------------------------------ */
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active'); // Optional: Add animation class to hamburger
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    /* ------------------------------
       Navbar Animated Indicator
    ------------------------------ */
    function moveIndicator(element) {
        if (!element) return;

        // Don't show indicator on mobile view where menu is vertical
        if (window.innerWidth <= 768) return;

        const width = element.offsetWidth;
        const left = element.offsetLeft;

        navIndicator.style.width = `${width}px`;
        navIndicator.style.left = `${left}px`;
    }

    // Event listeners for hover effects
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            moveIndicator(e.target);
        });
    });

    // On mouse leave from the menu container, reset to the active link
    navMenu.addEventListener('mouseleave', () => {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) {
            moveIndicator(activeLink);
        } else {
            // If no active link, hide indicator
            navIndicator.style.width = '0px';
        }
    });

    /* ------------------------------
       Scrollspy (Highlight Active Section)
    ------------------------------ */
    const observerOptions = {
        threshold: 0.3, // Trigger when 30% of section is visible
        rootMargin: "-20% 0px -50% 0px" // Adjust viewport triggering area
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);

                if (activeLink) {
                    activeLink.classList.add('active');
                    moveIndicator(activeLink);
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    /* ------------------------------
       Initial Load Setup
    ------------------------------ */
    // Initial position for indicator (if landing on specific hash or home)
    setTimeout(() => {
        const activeLink = document.querySelector('.nav-link.active') || navLinks[0];
        if (activeLink) {
            activeLink.classList.add('active'); // Ensure at least one is active
            moveIndicator(activeLink);
        }
    }, 100); // Small delay to ensure styles are loaded resizing is done

    // Handle resize to adjust indicator position
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) moveIndicator(activeLink);
    });
});
