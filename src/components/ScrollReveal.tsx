'use client';

import { useEffect, useRef, ReactNode } from 'react';

type Direction = 'up' | 'left' | 'right' | 'scale' | 'fade';

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: Direction;
}

const directionMap: Record<Direction, string> = {
    up: 'st-fade-up',
    left: 'st-fade-left',
    right: 'st-fade-right',
    scale: 'st-scale-in',
    fade: 'st-fade',
};

export function ScrollReveal({
    children,
    className = '',
    delay = 0,
    direction = 'up',
}: ScrollRevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('in-view');
                    observer.unobserve(el);
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const animClass = directionMap[direction];
    const delayStyle = delay > 0 ? `transition-delay: ${delay * 100}ms;` : '';

    return (
        <div
            ref={ref}
            className={`${animClass} ${className}`}
            style={delayStyle ? { transitionDelay: `${delay * 100}ms` } : undefined}
        >
            {children}
        </div>
    );
}
