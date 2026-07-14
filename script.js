/*
  =========================================
  1. BACKGROUND SPARKLE & CONFETTI CANVAS ENGINE
  =========================================
*/

const canvas = document.getElementById('sparkle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let confettis = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Sparkle Particle Class (Twinkling floating dust)
class SparkleParticle {
  constructor() {
    this.reset();
    this.y = Math.random() * canvas.height; // Spread initially
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 20 + 5;
    this.size = Math.random() * 1.8 + 0.8; // Small delicate particles
    this.speedY = -(Math.random() * 0.4 + 0.15); // Floating upwards slowly
    this.speedX = Math.random() * 0.3 - 0.15; // Soft lateral breeze
    this.alpha = Math.random() * 0.4 + 0.2; // Twinkling opacity
    this.fadeSpeed = Math.random() * 0.003 + 0.001;
    this.color = this.getRandomColor();
  }

  getRandomColor() {
    const colors = [
      'rgba(212, 175, 55, ',   // Premium Gold
      'rgba(255, 183, 178, ',  // Pastel Pink
      'rgba(255, 255, 255, ',  // Pure White
      'rgba(255, 229, 236, '   // Cream Pink
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.alpha -= this.fadeSpeed;

    // Twinkle effect (fade in and out)
    if (this.alpha <= 0 || this.y < -10) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.shadowBlur = 3;
    ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
    ctx.fill();
    ctx.restore();
  }
}

// Confetti Particle Class (Hearts & Shimmers)
class ConfettiParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 10 + 6; // Small cute confettis

    // Spread upwards in a fountain angle
    const angle = Math.random() * Math.PI - Math.PI;
    const speed = Math.random() * 9 + 4;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 2; // Extra upward thrust

    this.gravity = 0.18;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 8 - 4;
    this.alpha = 1;
    this.decay = Math.random() * 0.012 + 0.008;
    this.isHeart = Math.random() > 0.45; // Mix of hearts and sparklers
    this.color = this.getRandomColor();
  }

  getRandomColor() {
    const colors = [
      '#FFB7B2', // Pastel Pink
      '#FFE5EC', // Light Rose
      '#FFCAD4', // Warm Pink
      '#D4AF37', // Gold Matte
      '#E5D3B3', // Champagne Gold
      '#FFFFFF'  // White Accent
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.alpha -= this.decay;
  }

  draw() {
    if (this.alpha <= 0) return;

    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;

    if (this.isHeart) {
      // Draw smooth romantic heart shape
      ctx.beginPath();
      const d = this.size;
      ctx.moveTo(0, -d / 4);
      ctx.bezierCurveTo(-d / 2, -d / 2 - d / 4, -d, -d / 4, 0, d / 2);
      ctx.bezierCurveTo(d, -d / 4, d / 2, -d / 2 - d / 4, 0, -d / 4);
      ctx.fill();
    } else {
      // Draw circular sparkles
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// Populate ambient sparkle particles
const maxParticles = 65;
for (let i = 0; i < maxParticles; i++) {
  particles.push(new SparkleParticle());
}

// Confetti burst trigger
function triggerConfetti(x, y) {
  const count = 75;
  for (let i = 0; i < count; i++) {
    confettis.push(new ConfettiParticle(x, y));
  }
}

// Animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update & Draw Ambient Sparkles
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Update & Draw Confettis
  for (let i = confettis.length - 1; i >= 0; i--) {
    confettis[i].update();
    confettis[i].draw();
    if (confettis[i].alpha <= 0) {
      confettis.splice(i, 1);
    }
  }

  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);


/*
  =========================================
  2. UTILITY & NAVIGATION SYSTEM (STATES)
  =========================================
*/

function transitionTo(currentStepId, nextStepId) {
  const current = document.getElementById(currentStepId);
  const next = document.getElementById(nextStepId);

  if (!current || !next) return;

  // Add the slide-up/fadeout class to active step
  current.classList.add('fade-out-transition');

  setTimeout(() => {
    current.classList.remove('active', 'fade-out-transition');
    next.classList.add('active');

    // Auto-scroll screen top if scaled
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 800); // Syncs with 0.8s CSS transition
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Premium ripple click animation implementation
document.querySelectorAll('.btn-ripple').forEach(button => {
  button.addEventListener('click', function (e) {
    const ripple = this.querySelector('.ripple-element');
    if (!ripple) return;

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = `${size}px`;

    // Mouse click coordinate relative to button bounding rect
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    // Reset animation
    ripple.classList.remove('animate');
    void ripple.offsetWidth; // Trigger DOM reflow
    ripple.classList.add('animate');
  });
});


/*
  =========================================
  3. TYPEWRITER WRITER & ERASER ENGINE
  =========================================
*/

function typeSentence(element, text, speed = 60) {
  return new Promise(resolve => {
    let index = 0;
    element.innerHTML = '';

    function type() {
      if (index < text.length) {
        element.innerHTML += text.charAt(index);
        index++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    }
    type();
  });
}

function fadeOutText(element) {
  return new Promise(resolve => {
    element.style.transition = 'opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    element.style.opacity = '0';
    setTimeout(() => {
      element.innerHTML = '';
      element.style.opacity = '1';
      resolve();
    }, 500);
  });
}


/*
  =========================================
  4. PHOTO LOADING & LIFECYCLE
  =========================================
*/

const finalPhotoSrc = 'foto.jpg';

window.addEventListener('load', () => {
  startLoading();
});

function startLoading() {
  const fill = document.getElementById('progress-fill');
  const percentage = document.getElementById('progress-percentage');
  const subtitle = document.getElementById('loading-subtitle');

  // Set initial text
  subtitle.textContent = "Bentar ya, lagi ngeliatin fotonya...";

  let progress = 0;

  // Load photo directly
  document.getElementById('reactions-photo-img').src = finalPhotoSrc;
  document.getElementById('ending-photo-img').src = finalPhotoSrc;

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 1;

    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      fill.style.width = '100%';
      percentage.textContent = '100%';

      setTimeout(() => {
        transitionTo('step-loading', 'step-intro');
        setTimeout(() => {
          playIntroSequence();
        }, 1000);
      }, 1000);
    } else {
      fill.style.width = progress + '%';
      percentage.textContent = progress + '%';

      if (progress >= 55 && subtitle.textContent === "Bentar ya, lagi ngeliatin fotonya...") {
        subtitle.style.transition = 'opacity 0.4s ease';
        subtitle.style.opacity = '0';
        setTimeout(() => {
          subtitle.textContent = "Bentar... nyiapin reaksi paling pas...";
          subtitle.style.opacity = '1';
        }, 400);
      }
    }
  }, 100 + Math.random() * 60);
}


async function playIntroSequence() {
  const introText = document.getElementById('intro-text');

  // Sentence 1
  await typeSentence(introText, "Awalnya aku mikir... ah, paling foto biasa aja.");
  await sleep(1800);
  await fadeOutText(introText);

  // Sentence 2
  await typeSentence(introText, "Tapi pas diperhatiin...");
  await sleep(1800);
  await fadeOutText(introText);

  // Sentence 3
  await typeSentence(introText, "Kok jadi nggak bisa berhenti ngeliatin ya?");
  await sleep(2200);

  // Transition directly to reactions card layout
  setupReactions();
  transitionTo('step-intro', 'step-reactions');
}





/*
  =========================================
  7. REACTION CARD ROTATION & NAVIGATION
  =========================================
*/

const reactions = [
  { text: "Pertama kali liat foto ini, jujur pandanganku langsung tertuju ke kamu, Sayangggg...", effect: "fade" },
  { text: "Apalagi senyum manis kamu yang selalu bikin candu itu.", effect: "slide" },
  { text: "Terus pas merhatiin matamu...", effect: "glow" },
  { text: "Ada keteduhan yang bikin hatiku berasa tenang banget.", effect: "floating" },
  { text: "Bahkan perpaduan hijab kamu hari itu keliatan rapi dan anggun banget, Sayanggggg.", effect: "glow" },
  { text: "Perpaduan warna hijabnya juga pas banget, bikin aura cantik kamu makin keluar.", effect: "fade" },
  { text: "Suka banget deh cara kamu menatap kamera, kayak lagi ngeliatin aku secara langsung.", effect: "slide" },
  { text: "Tatapan itu lho... yang selalu berhasil bikin jantungku deg-degan gak karuan.", effect: "glow" },
  { text: "Sampai-sampai setiap sudut di foto ini rasanya pas banget, gak ada kurangnya sama sekali.", effect: "floating" },
  { text: "Dari warna, pencahayaan, sampai ekspresi kamu... semuanya sempurna.", effect: "slide" },
  { text: "Lalu aku sadar...", effect: "fade" },
  { text: "Aku dari tadi malah senyum-senyum sendiri di depan layar kayak orang ilang. ❤️", effect: "glow" },
  { text: "Kamu bener-bener punya cara tersendiri buat bikin hari-hariku jauh lebih indah, Sayang.", effect: "glow" },
  { text: "Makasih yaa udah hadir dan selalu jadi alasan di balik senyumku setiap hari. 💖", effect: "floating" }
];

let currentReactionIndex = 0;

function setupReactions() {
  const container = document.getElementById('reaction-card-container');
  const dotsContainer = document.getElementById('reaction-dots');
  container.innerHTML = '';
  dotsContainer.innerHTML = '';

  reactions.forEach((reaction, index) => {
    // 1. Create card element
    const card = document.createElement('div');
    card.className = `reaction-card ${reaction.effect}`;
    if (index === 0) card.classList.add('active');
    card.id = `reaction-card-${index}`;

    const p = document.createElement('p');
    p.className = 'reaction-card-text';
    p.textContent = reaction.text;

    card.appendChild(p);
    container.appendChild(card);

    // 2. Create indicator dot
    const dot = document.createElement('div');
    dot.className = `reaction-dot ${index === 0 ? 'active' : ''}`;
    dot.id = `reaction-dot-${index}`;
    dot.addEventListener('click', () => {
      showReaction(index);
    });
    dotsContainer.appendChild(dot);
  });

  currentReactionIndex = 0;
  updateNextButtonText();
}

function showReaction(index) {
  if (index === currentReactionIndex) return;
  if (index < 0 || index >= reactions.length) return;

  // Hide current card and dot active status
  const currentCard = document.getElementById(`reaction-card-${currentReactionIndex}`);
  const currentDot = document.getElementById(`reaction-dot-${currentReactionIndex}`);
  if (currentCard) currentCard.classList.remove('active');
  if (currentDot) currentDot.classList.remove('active');

  // Show target card and dot
  currentReactionIndex = index;
  const newCard = document.getElementById(`reaction-card-${currentReactionIndex}`);
  const newDot = document.getElementById(`reaction-dot-${currentReactionIndex}`);
  if (newCard) newCard.classList.add('active');
  if (newDot) newDot.classList.add('active');

  updateNextButtonText();
}

function updateNextButtonText() {
  const btn = document.getElementById('btn-next-reaction');
  if (currentReactionIndex === reactions.length - 1) {
    btn.innerHTML = '<span>Kesimpulan... ✨</span>';
  } else {
    btn.innerHTML = '<span>Lanjut ✨</span>';
  }
}

// Next reaction button trigger
document.getElementById('btn-next-reaction').addEventListener('click', function (e) {
  if (currentReactionIndex < reactions.length - 1) {
    showReaction(currentReactionIndex + 1);
  } else {
    // Go to ending state
    transitionTo('step-reactions', 'step-ending');
    setTimeout(() => {
      playEndingSequence();
    }, 1000);
  }
});


/*
  =========================================
  8. ENDING TYPEWRITER & RESET CYCLE
  =========================================
*/

async function playEndingSequence() {
  const endingText = document.getElementById('ending-text');
  const btnReset = document.getElementById('btn-reset');
  btnReset.style.display = 'none';
  btnReset.style.opacity = '0';

  // Sentence 1: "Intinya sih..."
  await typeSentence(endingText, "Intinya sih...");
  await sleep(1500);
  await fadeOutText(endingText);

  // Sentence 2: "Foto kamuuu ini terlalu berharga buat cuma diliat sekali lewat."
  await typeSentence(endingText, "Foto kamuuu ini terlalu berharga buat cuma diliat sekali lewat.");
  await sleep(2200);
  await fadeOutText(endingText);

  // Sentence 3: "Kalau boleh jujur ya, Sayang..."
  await typeSentence(endingText, "Kalau boleh jujur ya, Sayang...");
  await sleep(1500);
  await fadeOutText(endingText);

  // Sentence 4: "Aku bakal curi-curi waktu terus di sela kesibukanku cuma buat ngeliatin foto kamu ini. ❤️"
  await typeSentence(endingText, "Aku bakal curi-curi waktu terus di sela kesibukanku cuma buat ngeliatin foto kamu ini. ❤️");
  await sleep(2200);
  await fadeOutText(endingText);

  // Sentence 5: "Jadi... jangan bosen ya kalau aku liatin terus."
  await typeSentence(endingText, "Jadi... jangan bosen ya kalau aku liatin terus.");
  await sleep(1800);
  await fadeOutText(endingText);

  // Sentence 6: "Love youuu, Sayangkuuuuuu Nanda Safitri... 💕"
  await typeSentence(endingText, "Love youuu, Sayangkuuuuuu Nanda Safitri... 💕");
  await sleep(1200);

  // Fade-in the final resetting button
  btnReset.style.display = 'inline-flex';
  setTimeout(() => {
    btnReset.style.transition = 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
    btnReset.style.opacity = '1';
  }, 50);
}

// Reset everything to Intro Screen with confetti burst!
document.getElementById('btn-reset').addEventListener('click', function (e) {
  const rect = this.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  triggerConfetti(x, y);

  // Return to Intro Screen so they can re-experience the whole story
  setTimeout(() => {
    transitionTo('step-ending', 'step-intro');
    setTimeout(() => {
      playIntroSequence();
    }, 1000);
  }, 1600);
});
