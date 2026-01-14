// Generar partículas flotantes
        const particlesContainer = document.getElementById('particles');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 5 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDelay = Math.random() * 10 + 's';
            particlesContainer.appendChild(particle);
        }

        // Modal de hechizo
        const modal = document.getElementById('modal');
        const spellButton = document.getElementById('spellButton');
        const closeModal = document.getElementById('closeModal');

        spellButton.addEventListener('click', () => {
            modal.style.display = 'flex';
        });

        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Animación al hacer scroll en la carta
        const loveLetter = document.getElementById('loveLetter');
        window.addEventListener('scroll', () => {
            const rect = loveLetter.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                loveLetter.classList.add('visible');
            }
        });