import { CONFIG } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Config values
    document.getElementById('apk-version').textContent = `Version: ${CONFIG.appVersion}`;
    document.getElementById('apk-size').textContent = `Size: ${CONFIG.apkSize}`;
    document.getElementById('apk-min-os').textContent = `Requires: ${CONFIG.minAndroidVersion}`;
    
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.href = CONFIG.apkPath;
        // set download attribute to prompt file download instead of navigation
        downloadBtn.setAttribute('download', 'xwavy-app-release.apk');
    }

    // Set dynamic current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 2. Render Features
    const featuresContainer = document.getElementById('features-container');
    if (featuresContainer && CONFIG.features) {
        CONFIG.features.forEach(feature => {
            const card = document.createElement('div');
            card.className = 'feature-card';
            card.innerHTML = `
                <i class="${feature.icon} feature-icon"></i>
                <h3>${feature.title}</h3>
                <p>${feature.description}</p>
            `;
            featuresContainer.appendChild(card);
        });
    }

    // 3. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked if it wasn't already active
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // 4. Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
