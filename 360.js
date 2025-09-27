document.addEventListener('DOMContentLoaded', () => {
    const doorContainer = document.getElementById('door-container');
    const skyboxOverlay = document.getElementById('skybox-overlay');
    const closeBtn = document.getElementById('close-btn');
    const iframe = document.getElementById('skybox-iframe');

    // Door click handler
    doorContainer.addEventListener('click', () => {
        // Add door opening animation class
        doorContainer.classList.add('door-open');
        
        // Show VR view after door animation
        setTimeout(() => {
            skyboxOverlay.classList.remove('hidden');
            skyboxOverlay.classList.add('flex');
        }, 500); // Wait for door animation
    });

    // Close button handler
    closeBtn.addEventListener('click', () => {
        skyboxOverlay.classList.add('hidden');
        skyboxOverlay.classList.remove('flex');
        // Reset door animation
        doorContainer.classList.remove('door-open');
    });

    // Add door opening animation styles
    const style = document.createElement('style');
    style.textContent = `
        .door-panel {
            transform-origin: left;
            transition: transform 0.5s ease-in-out;
        }
        
        .door-open .door-panel {
            transform: perspective(1000px) rotateY(-105deg);
        }
        
        #skybox-iframe {
            width: 90vw;
            height: 90vh;
            max-width: 1200px;
            border: none;
            border-radius: 0.5rem;
        }

        #skybox-overlay {
            opacity: 0;
            transition: opacity 0.3s ease-in-out;
        }

        #skybox-overlay.flex {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
});