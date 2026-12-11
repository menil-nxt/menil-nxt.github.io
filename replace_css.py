import re

with open('style.css', 'r') as f:
    content = f.read()

new_css = """/* ==================== EXPERTISE SECTION ==================== */
.expertise {
    background: var(--bg-color);
    padding: 6rem 0;
    overflow: hidden;
}

.expertise-container {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
    min-height: 1150px;
}

/* Background curve */
.expertise-curve {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
}

/* Header Text */
.expertise-header {
    position: absolute;
    top: 80px;
    left: 40px;
    max-width: 400px;
    z-index: 2;
}

.expertise-header .badge {
    display: inline-block;
    padding: 6px 18px;
    border: 2px solid var(--text-color);
    border-radius: 20px;
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 20px;
    color: var(--text-color);
}

.expertise-header h2 {
    font-size: 4.5rem;
    font-weight: 900;
    line-height: 1.1;
    margin-bottom: 20px;
    color: var(--text-color);
}
.expertise-header h2 span {
    color: var(--main-color);
}

.expertise-header p {
    font-size: 1.6rem;
    line-height: 1.6;
    color: var(--text-color);
    opacity: 0.8;
}

/* Cards */
.exp-card {
    position: absolute;
    width: 320px;
    padding: 40px 30px;
    border-radius: 24px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
    z-index: 2;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
}
.exp-card:hover {
    box-shadow: 0 25px 50px rgba(0,0,0,0.25);
    z-index: 10;
}

.card-pin {
    position: absolute;
    top: 15px;
    left: 50%;
    transform: translateX(-50%);
    width: 14px;
    height: 14px;
    background: #e0e0e0;
    border-radius: 50%;
    box-shadow: inset 0 -2px 4px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.3);
}

.exp-card .card-num {
    display: block;
    font-size: 1.5rem;
    font-style: italic;
    font-weight: 700;
    margin-bottom: 12px;
    opacity: 0.9;
}

.exp-card h3 {
    font-size: 2.4rem;
    font-weight: 800;
    margin-bottom: 15px;
    line-height: 1.2;
}

.exp-card p {
    font-size: 1.5rem;
    line-height: 1.6;
    opacity: 0.95;
}

/* Red Cards */
.red-card {
    background: linear-gradient(135deg, #ff4b4b, #d82b2b);
    color: #ffffff;
}
.red-card h3, .red-card .card-num, .red-card p {
    color: #ffffff;
}

/* White Cards */
.white-card {
    background: #ffffff;
    color: #222222;
}
.white-card h3, .white-card .card-num, .white-card p {
    color: #222222;
}

/* Positions and Rotations (Desktop) */
.card-1 {
    top: 30px;
    right: 80px;
    transform: rotate(5deg);
}
.card-1:hover { transform: rotate(0deg) scale(1.05); }

.card-2 {
    top: 320px;
    left: 100px;
    transform: rotate(-6deg);
}
.card-2:hover { transform: rotate(0deg) scale(1.05); }

.card-3 {
    top: 550px;
    right: 120px;
    transform: rotate(4deg);
}
.card-3:hover { transform: rotate(0deg) scale(1.05); }

.card-4 {
    top: 800px;
    left: 180px;
    transform: rotate(-3deg);
}
.card-4:hover { transform: rotate(0deg) scale(1.05); }

/* Responsive adjustments */
@media screen and (max-width: 991px) {
    .expertise-container {
        min-height: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 30px;
        padding-top: 40px;
    }
    .expertise-curve {
        display: none; /* Hide SVG curve on smaller screens */
    }
    .expertise-header {
        position: relative;
        top: 0;
        left: 0;
        max-width: 100%;
        text-align: center;
        margin-bottom: 30px;
        padding: 0 20px;
    }
    .exp-card {
        position: relative;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        transform: rotate(0) !important;
        width: 90%;
        max-width: 450px;
    }
    .exp-card:hover {
        transform: translateY(-8px) !important;
    }
}
"""

start_idx = content.find("/* ==================== ROADMAP TIMELINE (CURVED) ==================== */")
if start_idx != -1:
    content = content[:start_idx] + new_css
else:
    # If not found, just append to the end
    content = content + "\n" + new_css

with open('style.css', 'w') as f:
    f.write(content)
print("CSS updated.")
