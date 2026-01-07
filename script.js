// Global JavaScript for Build Your Wealth

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Active Link Highlighting
    // Updated to handle sub-directories
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Handle root index page vs subfolders
        // Example: logic to detect if we are in /about/ and link is ../about/ or about/

        // Simple distinct check based on folder names
        if (currentPath.includes('about') && linkHref.includes('about')) link.classList.add('active');
        else if (currentPath.includes('services') && linkHref.includes('services')) link.classList.add('active');
        else if (currentPath.includes('resources') && linkHref.includes('resources')) link.classList.add('active');
        else if (currentPath.includes('contact') && linkHref.includes('contact')) link.classList.add('active');
        else if ((currentPath === '/' || currentPath.endsWith('index.html')) && !currentPath.match(/(about|services|resources|contact|book)/) && (linkHref === 'index.html' || linkHref === './index.html' || linkHref === '../index.html')) {
            link.classList.add('active');
        }
    });

    console.log('Build Your Wealth: Global scripts loaded.');
});
