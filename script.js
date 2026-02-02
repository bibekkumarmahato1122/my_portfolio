// script.js
// Function to toggle dark/light mode
function toggleTheme() {
    const body = document.body;
    const button = document.getElementById('theme-toggle');
    body.classList.toggle('dark-mode');
    // Update button text based on current mode
    if (body.classList.contains('dark-mode')) {
        button.textContent = 'Toggle Light Mode';
    } else {
        button.textContent = 'Toggle Dark Mode';
    }
}

// Add event listener to theme toggle button
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

// Typing effect for introduction text in hero section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = ''; // Clear initial text
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect on page load
window.addEventListener('load', () => {
    const introText = document.getElementById('intro-text');
    const originalText = introText.textContent;
    typeWriter(introText, originalText);
});

// Smooth scroll navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Button click animation for project buttons
document.querySelectorAll('.project-btn').forEach(button => {
    button.addEventListener('click', () => {
        button.style