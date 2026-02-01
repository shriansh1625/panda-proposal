// --- MUSIC LOGIC ---
const audioPlayer = document.getElementById('audioPlayer');
let currentBtn = null;

function playSong(source, element) {
    if (element.classList.contains('playing')) {
        audioPlayer.pause();
        element.classList.remove('playing');
        currentBtn = null;
        return;
    }
    document.querySelectorAll('.song-item').forEach(item => { item.classList.remove('playing'); });
    element.classList.add('playing');
    audioPlayer.src = source;
    audioPlayer.play().catch(e => console.log("Interaction needed to play audio"));
    currentBtn = element;
}

// --- SETUP ---
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const proposalBtn = document.getElementById('proposalBtn');
const emoji = document.getElementById('emoji');
const titleText = document.getElementById('titleText');
const mainCard = document.getElementById('mainCard');
const doctorView = document.getElementById('doctor-view');
const proposalCard = document.getElementById('proposal-card');
const letterOverlay = document.getElementById('letter-overlay');
const letterContent = document.getElementById('letterContent');
const shapesContainer = document.getElementById('shapes');

let noCount = 0;

// Create Background Shapes
for(let i=0; i<15; i++) {
    let div = document.createElement('div');
    div.className = 'shape';
    div.style.left = Math.random() * 100 + '%';
    div.style.width = Math.random() * 100 + 50 + 'px';
    div.style.height = div.style.width;
    div.style.animationDuration = Math.random() * 10 + 10 + 's';
    div.style.animationDelay = Math.random() * 5 + 's';
    shapesContainer.appendChild(div);
}

// --- INTERACTION LOGIC ---
function runAway(e) {
    if(e) e.preventDefault();
    if (noBtn.parentNode !== document.body) {
        const rect = noBtn.getBoundingClientRect();
        document.body.appendChild(noBtn);
        noBtn.style.position = 'fixed';
        noBtn.style.left = rect.left + 'px';
        noBtn.style.top = rect.top + 'px';
        noBtn.style.zIndex = "9999";
    }
    const btnWidth = noBtn.offsetWidth; const btnHeight = noBtn.offsetHeight;
    const winWidth = window.innerWidth; const winHeight = window.innerHeight;
    const minX = 20; const maxX = winWidth - btnWidth - 20;
    const minY = 20; const maxY = winHeight - btnHeight - 20;
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;
    noBtn.style.left = newX + 'px'; noBtn.style.top = newY + 'px';
    noCount++;
    emoji.classList.remove('happy', 'sad', 'cry', 'love');
    if (noCount < 3) { emoji.classList.add('sad'); titleText.innerText = "Please? 🥺"; } 
    else { emoji.classList.add('cry'); titleText.innerText = "Don't do this... 😭"; }
}

function showLove() {
    // 1. Update Emoji IMMEDIATELY to Heart Eyes (FIX APPLIED)
    emoji.classList.remove('happy', 'sad', 'cry');
    emoji.classList.add('love');

    // 2. Hide the standard card (Delayed slightly to see emoji)
    setTimeout(() => {
        mainCard.style.transition = "all 0.5s ease";
        mainCard.style.transform = "scale(0.8)";
        mainCard.style.opacity = "0";
        noBtn.style.display = 'none';
        document.querySelector('.playlist-container').style.display = 'none';
    }, 300);

    // 3. Confetti
    startConfetti();

    // 4. Show Doctor/Heart View
    setTimeout(() => {
        doctorView.style.display = "flex";
        void doctorView.offsetWidth; // trigger reflow
        doctorView.style.opacity = "1";

        // 5. Hide Doctor View and Show PROPOSAL CARD after 5 seconds
        setTimeout(() => {
            doctorView.style.opacity = "0";
            setTimeout(() => {
                doctorView.style.display = "none";
                
                // Show Proposal
                proposalCard.style.display = "flex";
                void proposalCard.offsetWidth; 
                proposalCard.style.opacity = "1";
                proposalCard.style.transform = "translate(-50%, -50%) scale(1)";
                
            }, 500);
        }, 5000); 
    }, 800);
}

function acceptProposal() {
    // 6. Hide Proposal and Show Letter
    proposalCard.style.opacity = "0";
    setTimeout(() => {
        proposalCard.style.display = "none";
        document.body.style.overflow = "auto";
        letterOverlay.style.opacity = "1";
        letterOverlay.style.pointerEvents = "auto";
        setTimeout(() => { letterContent.classList.add('show'); }, 100);
        
        // MORE Confetti for the Yes!
        startConfetti();
    }, 500);
}

// Event Listeners
noBtn.addEventListener('mouseover', runAway);
noBtn.addEventListener('touchstart', runAway);
noBtn.addEventListener('click', runAway);
yesBtn.addEventListener('click', showLove);
proposalBtn.addEventListener('click', acceptProposal);

// --- CONFETTI ---
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let particles = [];
const colors = ['#ff3b5c', '#ff9a9e', '#fbd349', '#ffffff'];
function startConfetti() { for(let i=0; i<200; i++) { particles.push(new Particle()); } animate(); }
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 10 + 5; this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = Math.random() * 3 - 1.5; this.speedY = Math.random() * 3 + 2;
        this.rotation = Math.random() * 360; this.rotationSpeed = Math.random() * 5 - 2.5;
    }
    update() { this.y += this.speedY; this.x += this.speedX; this.rotation += this.rotationSpeed; }
    draw() { ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rotation * Math.PI / 180); ctx.fillStyle = this.color; ctx.fillRect(0, 0, this.size, this.size); ctx.restore(); }
}
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => { p.update(); p.draw(); if (p.y > canvas.height) particles.splice(index, 1); });
    if(particles.length > 0) requestAnimationFrame(animate);
}
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });