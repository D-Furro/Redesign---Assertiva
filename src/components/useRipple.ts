'use client';

import { useCallback } from 'react';

/**
 * Returns a click handler that creates a ripple effect on the target element.
 * Usage: <button onClick={createRipple}>...</button>
 */
export function useRipple() {
    const createRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height) * 2;
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.className = 'ripple-circle';
        ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      top: ${y}px;
      left: ${x}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      pointer-events: none;
      transform: scale(0);
      animation: ripple-expand 0.6s ease-out forwards;
    `;

        // Ensure relative positioning on parent
        if (getComputedStyle(button).position === 'static') {
            button.style.position = 'relative';
        }
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        ripple.addEventListener('animationend', () => ripple.remove());
    }, []);

    return createRipple;
}
