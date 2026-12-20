/* Subtle floating Stay Snatched sparkles. */
(() => {
    const container = document.querySelector('.sparkle-container');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (!container || reducedMotion) return;

    const icons = ['✦', '✧', '✨', '♡'];
    const sparkleCount = coarsePointer ? 7 : 12;
    const sparkles = [];
    let frameId = null;

    for (let index = 0; index < sparkleCount; index += 1) {
        const element = document.createElement('span');
        element.className = 'sparkle';
        element.textContent = icons[Math.floor(Math.random() * icons.length)];
        element.setAttribute('aria-hidden', 'true');

        const data = {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            speed: 0.18 + Math.random() * 0.42,
            rotation: Math.random() * 360,
            rotationSpeed: -0.22 + Math.random() * 0.44,
            size: 10 + Math.random() * 12,
            opacity: 0.16 + Math.random() * 0.28
        };

        element.style.fontSize = `${data.size}px`;
        element.style.opacity = data.opacity;
        container.appendChild(element);
        sparkles.push({ element, data });
    }

    function animateSparkles() {
        const time = performance.now() * 0.001;

        sparkles.forEach(({ element, data }) => {
            data.y -= data.speed;
            data.rotation += data.rotationSpeed;

            if (data.y < -35) {
                data.y = window.innerHeight + 35;
                data.x = Math.random() * window.innerWidth;
            }

            const scale = 0.92 + Math.sin(time * 1.4 + data.x) * 0.08;
            element.style.transform = `translate3d(${data.x}px, ${data.y}px, 0) rotate(${data.rotation}deg) scale(${scale})`;
        });

        frameId = window.requestAnimationFrame(animateSparkles);
    }

    animateSparkles();

    window.addEventListener('resize', () => {
        sparkles.forEach(({ data }) => {
            data.x = Math.min(data.x, window.innerWidth);
            data.y = Math.min(data.y, window.innerHeight);
        });
    }, { passive: true });

    window.addEventListener('pagehide', () => {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
    }, { once: true });
})();
