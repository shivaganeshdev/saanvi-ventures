'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GsapTextRevealProps {
  children: string; // The text to reveal
  className?: string; // Additional classes for the container
  delay?: number; // Delay before starting the animation
  stagger?: number; // Time between each word/char
  trigger?: boolean; // Whether to trigger immediately or on scroll (default: true = scroll)
}

export default function GsapTextReveal({
  children,
  className = '',
  delay = 0,
  stagger = 0.03,
  trigger = true,
}: GsapTextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const text = children.split(''); // Split into characters for ultra-smooth reveal

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char');

    const anim = gsap.fromTo(
      chars,
      {
        y: 100,
        opacity: 0,
        rotateX: -80,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: stagger,
        duration: 1.2,
        ease: 'power4.out', // Premium friction-based ease
        delay: delay,
        scrollTrigger: trigger
          ? {
              trigger: containerRef.current,
              start: 'top 85%', // Trigger when top of text hits 85% of viewport height
              toggleActions: 'play none none reverse',
            }
          : undefined,
      }
    );

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [delay, stagger, trigger]);

  return (
    <span ref={containerRef} className={`inline-block overflow-hidden leading-[1.1] ${className}`}>
      {text.map((char, i) => (
        <span
          key={i}
          className="char inline-block origin-bottom transform-style-3d will-change-transform"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
