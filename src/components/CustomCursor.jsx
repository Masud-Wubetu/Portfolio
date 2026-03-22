import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [isMoving, setIsMoving] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // Update CSS variables for the background shine effect
            document.body.style.setProperty('--x', `${e.clientX}px`);
            document.body.style.setProperty('--y', `${e.clientY}px`);

            setIsMoving(true);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setIsMoving(false), 100);

            const target = e.target;
            setIsPointer(window.getComputedStyle(target).cursor === 'pointer' || target.tagName === 'A' || target.tagName === 'BUTTON');
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return (
        <>
            {/* Main Cursor Dot — purple glow */}
            <div
                className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999]"
                style={{
                    transform: `translate(${position.x - 8}px, ${position.y - 8}px) scale(${isPointer ? 2 : 1})`,
                    background: '#a855f7',
                    boxShadow: '0 0 12px 4px rgba(168, 85, 247, 0.5)',
                    transition: 'transform 0.05s ease-out',
                }}
            />

            {/* Outer Circle — purple border with glow */}
            <div
                className={`fixed top-0 left-0 w-12 h-12 border-2 rounded-full pointer-events-none z-[9998] ${isMoving ? 'scale-150 opacity-100' : 'scale-100 opacity-60'}`}
                style={{
                    transform: `translate(${position.x - 24}px, ${position.y - 24}px)`,
                    borderColor: 'rgba(168, 85, 247, 0.5)',
                    boxShadow: '0 0 8px 2px rgba(168, 85, 247, 0.2)',
                    transition: 'transform 0.03s ease-out, scale 0.3s ease-out, opacity 0.3s ease-out',
                }}
            />

            {/* Ripple/Bubble Effect on move */}
            {isMoving && (
                <div
                    className="fixed top-0 left-0 w-16 h-16 border-2 rounded-full pointer-events-none z-[9997] animate-ping"
                    style={{
                        transform: `translate(${position.x - 32}px, ${position.y - 32}px)`,
                        borderColor: 'rgba(168, 85, 247, 0.25)',
                    }}
                />
            )}
        </>
    );
};

export default CustomCursor;

