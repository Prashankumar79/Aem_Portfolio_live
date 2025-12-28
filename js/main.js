/**
 * Portfolio JavaScript
 * Handles accordion functionality for experience cards
 */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize accordions
    initAccordions();
});

function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.experience-card__header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const card = this.closest('.experience-card');
            const content = card.querySelector('.experience-card__content');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Toggle current
            this.setAttribute('aria-expanded', !isExpanded);
            content.hidden = isExpanded;
            card.setAttribute('data-expanded', !isExpanded);
        });
    });
}

// Smooth scroll for anchor links (fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
