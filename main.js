import { CONFIG } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Config values (Fallbacks initially)
    const versionEl = document.getElementById('apk-version');
    const sizeEl = document.getElementById('apk-size');
    const minOsEl = document.getElementById('apk-min-os');
    const downloadBtn = document.getElementById('download-btn');

    if (versionEl) versionEl.textContent = `Version: ${CONFIG.appVersion}`;
    if (sizeEl) sizeEl.textContent = `Size: ${CONFIG.apkSize}`;
    if (minOsEl) minOsEl.textContent = `Requires: ${CONFIG.minAndroidVersion}`;
    
    if (downloadBtn) {
        downloadBtn.href = CONFIG.apkPath;
        // The fallback is a webpage, so we shouldn't force download attribute yet
        downloadBtn.removeAttribute('download'); 
    }

    // Fetch latest release from GitHub API
    async function fetchLatestRelease() {
        try {
            const response = await fetch('https://api.github.com/repos/YourAryanX/xwavy_download/releases/latest');
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            
            // Find the first .apk asset
            const apkAsset = data.assets.find(asset => asset.name.endsWith('.apk'));
            
            if (apkAsset) {
                if (versionEl) versionEl.textContent = `Version: ${data.tag_name}`;
                
                // Convert bytes to MB
                const sizeMB = (apkAsset.size / (1024 * 1024)).toFixed(1);
                if (sizeEl) sizeEl.textContent = `Size: ${sizeMB} MB`;
                
                if (downloadBtn) {
                    downloadBtn.href = apkAsset.browser_download_url;
                    downloadBtn.setAttribute('download', apkAsset.name);
                }
            }
        } catch (error) {
            console.error('Error fetching latest GitHub release:', error);
            // On error, it will just keep the fallback values from config.js
        }
    }
    
    fetchLatestRelease();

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
