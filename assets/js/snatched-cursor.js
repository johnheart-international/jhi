/* Stay Snatched custom cursor — desktop pointer devices only. */
(() => {
    const star = document.getElementById('cursor-star');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!star || !finePointer || reducedMotion) {
        if (star) star.hidden = true;
        return;
    }

    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;
    let animationFrame = null;

    window.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        targetX = event.clientX;
        targetY = event.clientY;
    }, { passive: true });

    function followCursor() {
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;
        star.style.transform = `translate3d(${currentX - 12}px, ${currentY - 12}px, 0)`;
        animationFrame = window.requestAnimationFrame(followCursor);
    }

    followCursor();

    window.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse') return;

        star.animate(
            [{ scale: '1.45' }, { scale: '1' }],
            { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' }
        );

        const icons = ['✦', '✨', '💖', '✧'];
        icons.forEach((icon, index) => {
            const particle = document.createElement('span');
            particle.textContent = icon;
            particle.setAttribute('aria-hidden', 'true');
            particle.style.cssText = `
                position: fixed;
                left: ${event.clientX}px;
                top: ${event.clientY}px;
                z-index: 9998;
                color: #ff8ac5;
                font-size: ${14 + (index % 2) * 5}px;
                line-height: 1;
                pointer-events: none;
                filter: drop-shadow(0 0 6px rgba(255,15,135,.55));
            `;
            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * index) / icons.length;
            const distance = 38 + (index % 2) * 16;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance - 18;

            const motion = particle.animate(
                [
                    { transform: 'translate(-50%, -50%) scale(.65) rotate(0deg)', opacity: 0 },
                    { transform: 'translate(-50%, -50%) scale(1) rotate(35deg)', opacity: 1, offset: .18 },
                    { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(.55) rotate(95deg)`, opacity: 0 }
                ],
                { duration: 760, easing: 'ease-out' }
            );
            motion.finished.then(() => particle.remove()).catch(() => particle.remove());
        });
    });

    window.addEventListener('pagehide', () => {
        if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    }, { once: true });
})();
