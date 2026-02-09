import { Variants, Easing } from 'framer-motion';

// ===== FADE ANIMATIONS =====
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.6, ease: 'easeOut' }
    }
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' }
    }
};

export const fadeInDown: Variants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' }
    }
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' }
    }
};

export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' }
    }
};

// ===== SCALE ANIMATIONS =====
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: 'easeOut' }
    }
};

// ===== STAGGER CONTAINERS =====
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

export const staggerContainerFast: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.1
        }
    }
};

// ===== FLOATING ANIMATION =====
const easeInOut: Easing = 'easeInOut';

export const floatingAnimation = {
    y: [0, -20, 0],
    rotate: [0, 1, 0],
    transition: {
        duration: 6,
        repeat: Infinity,
        ease: easeInOut
    }
};

export const floatingAnimationSlow = {
    y: [0, -10, 0],
    transition: {
        duration: 8,
        repeat: Infinity,
        ease: easeInOut
    }
};

export const floatingAnimationDelayed = {
    y: [0, -15, 0],
    transition: {
        duration: 7,
        repeat: Infinity,
        ease: easeInOut,
        delay: 1
    }
};

// ===== HOVER EFFECTS =====
export const hoverLift = {
    y: -8,
    transition: { duration: 0.3, ease: 'easeOut' }
};

export const hoverScale = {
    scale: 1.02,
    transition: { duration: 0.3, ease: 'easeOut' }
};

export const hoverGlow = {
    boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)',
    transition: { duration: 0.3 }
};

// ===== CARD ANIMATION =====
export const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' }
    },
    hover: {
        y: -8,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        transition: { duration: 0.3 }
    }
};

// ===== SCROLL VIEWPORT CONFIG =====
export const defaultViewport = {
    once: true,
    margin: '-100px'
};

export const eagerViewport = {
    once: true,
    margin: '-50px'
};

// ===== COUNT UP ANIMATION HOOK =====
export const countUpConfig = {
    duration: 2,
    ease: 'easeOut' as const
};

// ===== LAYER ANIMATION (for Architecture) =====
export const layerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
        opacity: 1,
        scale: 1,
        transition: {
            delay: i * 0.15,
            duration: 0.5,
            ease: 'easeOut'
        }
    })
};

// ===== LINE DRAW ANIMATION =====
export const drawLine: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
        pathLength: 1,
        opacity: 1,
        transition: {
            pathLength: { duration: 1.5, ease: 'easeInOut' },
            opacity: { duration: 0.3 }
        }
    }
};

// ===== TAB ANIMATION =====
export const tabContentVariants: Variants = {
    hidden: { opacity: 0, x: 10 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.3 }
    },
    exit: {
        opacity: 0,
        x: -10,
        transition: { duration: 0.2 }
    }
};

// ===== PULSE ANIMATION =====
export const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
    }
};

// ===== SHIMMER ANIMATION =====
export const shimmerAnimation = {
    x: ['-100%', '100%'],
    transition: {
        repeat: Infinity,
        duration: 2,
        ease: 'linear'
    }
};
