import re

with open('style.css', 'r') as f:
    content = f.read()

new_css = """/* ==================== ROADMAP TIMELINE (CURVED) ==================== */
.roadmap {
    background: var(--bg-color);
}

.timeline {
    position: relative;
    max-width: 1000px;
    margin: 4rem auto 0;
    padding: 2rem 0;
}

/* Hide the old straight vertical line */
.timeline::after {
    display: none;
}

.timeline-item {
    position: relative;
    width: 50%;
    padding: 3rem 4rem;
}

/* Pull items up slightly so their borders overlap perfectly */
.timeline-item + .timeline-item {
    margin-top: -4px;
}

/* The curved path segment */
.timeline-item::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    border: 4px solid var(--main-color);
    z-index: 0;
}

/* Left items (Odd) */
.timeline-item:nth-child(odd) {
    left: 0;
}
.timeline-item:nth-child(odd)::before {
    left: 0;
    border-right: 0;
    border-radius: 60px 0 0 60px;
}

/* Right items (Even) */
.timeline-item:nth-child(even) {
    left: 50%;
}
.timeline-item:nth-child(even)::before {
    left: 0;
    border-left: 0;
    border-radius: 0 60px 60px 0;
}

/* The dots */
.timeline-dot {
    position: absolute;
    width: 24px;
    height: 24px;
    background-color: var(--bg-color);
    border: 4px solid var(--main-color);
    top: 50%;
    transform: translateY(-50%);
    border-radius: 50%;
    z-index: 2;
    box-shadow: 0 0 15px var(--main-color);
}

/* Place dots on the outer curves */
.timeline-item:nth-child(odd) .timeline-dot {
    left: -12px;
}
.timeline-item:nth-child(even) .timeline-dot {
    right: -12px;
}

/* Content Box */
.timeline-content {
    padding: 2.5rem;
    background-color: var(--snd-bg-color);
    position: relative;
    border-radius: 1.5rem;
    border: 2px solid transparent;
    transition: .4s ease;
    z-index: 1;
}

.timeline-item:hover .timeline-content {
    border-color: var(--main-color);
    box-shadow: 0 0 25px var(--main-color);
    transform: scale(1.03);
}

.timeline-content h3 {
    font-size: 2.2rem;
    color: var(--text-color);
    margin-bottom: 0.8rem;
}

.timeline-date {
    color: var(--main-color);
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1.2rem;
}

.timeline-content p {
    font-size: 1.6rem;
    line-height: 1.7;
}

/* Mobile Responsive - Revert to straight line for small screens */
@media screen and (max-width: 768px) {
    .timeline::after {
        display: block;
        content: '';
        position: absolute;
        width: 4px;
        background-color: var(--main-color);
        top: 0;
        bottom: 0;
        left: 31px;
    }
    
    .timeline-item {
        width: 100%;
        padding-left: 70px;
        padding-right: 25px;
        margin-top: 0 !important;
    }
    
    .timeline-item::before {
        display: none; /* Hide curves on mobile */
    }
    
    .timeline-item:nth-child(even) {
        left: 0;
    }
    
    .timeline-dot, .timeline-item:nth-child(odd) .timeline-dot, .timeline-item:nth-child(even) .timeline-dot {
        left: 21px;
        right: auto;
        top: 50%;
    }
}
"""

# Find where /* ==================== ROADMAP TIMELINE ==================== */ starts
start_idx = content.find("/* ==================== ROADMAP TIMELINE ==================== */")
if start_idx != -1:
    content = content[:start_idx] + new_css
    with open('style.css', 'w') as f:
        f.write(content)
    print("Successfully replaced.")
else:
    print("Could not find marker.")
