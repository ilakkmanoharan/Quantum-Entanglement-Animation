// script.js
const canvas = document.getElementById('quantumCanvas');
const ctx = canvas.getContext('2d');
const measureBtn = document.getElementById('measureBtn');
const distanceSlider = document.getElementById('distanceSlider');
const stateInfo = document.getElementById('stateInfo');

// Particle properties
let particleA = { x: 200, y: 300, state: null, radius: 20, angle: 0 };
let particleB = { x: 600, y: 300, state: null, radius: 20, angle: 0 };
let distance = 300; // Controlled by slider
let measured = false;

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw entanglement link (dashed line)
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = '#888';
    ctx.moveTo(particleA.x, particleA.y);
    ctx.lineTo(particleB.x, particleB.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Update and draw particles
    updateParticle(particleA);
    updateParticle(particleB);
    drawParticle(particleA, 'Particle A');
    drawParticle(particleB, 'Particle B');

    requestAnimationFrame(animate);
}

function updateParticle(particle) {
    // Simulate pulsing effect
    particle.angle += 0.05;
    particle.radius = 20 + 5 * Math.sin(particle.angle);
    // Update x position based on distance slider
    particleA.x = canvas.width / 2 - distance / 2;
    particleB.x = canvas.width / 2 + distance / 2;
}

function drawParticle(particle, label) {
    // Draw particle
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, 2 * Math.PI);
    ctx.fillStyle = particle.state === null ? '#888' : (particle.state === 'up' ? '#4CAF50' : '#FF5733');
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.stroke();

    // Draw label and state
    ctx.font = '16px Inter';
    ctx.fillStyle = '#333';
    ctx.fillText(label, particle.x - 30, particle.y - 30);
    if (particle.state) {
        ctx.fillText(`Spin: ${particle.state}`, particle.x - 30, particle.y + 40);
    }
}

// Measure function: Simulates quantum measurement
function measureParticles() {
    if (!measured) {
        // Randomly assign state to Particle A
        particleA.state = Math.random() > 0.5 ? 'up' : 'down';
        // Particle B gets opposite state (entangled)
        particleB.state = particleA.state === 'up' ? 'down' : 'up';
        measured = true;
        stateInfo.textContent = `Measured Particle A: Spin ${particleA.state}. Particle B: Spin ${particleB.state}.`;
    } else {
        // Reset for another measurement
        particleA.state = null;
        particleB.state = null;
        measured = false;
        stateInfo.textContent = 'Entangled particles: Measure one to see instant correlation!';
    }
}

// Event listeners
measureBtn.addEventListener('click', measureParticles);
distanceSlider.addEventListener('input', () => {
    distance = parseInt(distanceSlider.value);
});

// Start animation
animate();