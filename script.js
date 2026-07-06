// ============================================================
// FLOATING HEARTS BACKGROUND
// ============================================================
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💞', '💘', '💝'];

    for (let i = 0; i < 35; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-bg';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (Math.random() * 8 + 10) + 's';
        heart.style.fontSize = (Math.random() * 18 + 12) + 'px';
        heart.style.opacity = (Math.random() * 0.4 + 0.3).toString();
        container.appendChild(heart);
    }
}

// ============================================================
// DOM REFERENCES
// ============================================================
const envelope           = document.getElementById('envelope');
const heartSeal          = document.getElementById('heart-seal');
const frontFlap          = document.querySelector('.front-flap');
const card               = document.getElementById('card');
const envelopeWrapper    = document.getElementById('envelope-wrapper');
const storyContainer     = document.getElementById('story-container');
const backgroundMusic    = document.getElementById('background-music');
const photoFrame         = document.getElementById('photo-frame');

// ============================================================
// AUDIO — BLOB LOADER (fixes Chrome guest mode download issue)
// ============================================================
let blobMusicUrl = null;

async function loadMusicAsBlob() {
    try {
        const response = await fetch('music.mp3');
        if (!response.ok) throw new Error('fetch failed');
        const blob = await response.blob();
        blobMusicUrl = URL.createObjectURL(blob);
        backgroundMusic.src = blobMusicUrl;
        backgroundMusic.load();
        console.log('🎵 Audio pre-loaded as blob — ready to play.');
    } catch (err) {
        // Fallback: keep the original <source> tag src
        console.warn('Blob load failed, using original src:', err);
    }
}

function playMusic() {
    backgroundMusic.volume = 0;
    const playPromise = backgroundMusic.play();
    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                // Fade volume in smoothly
                let vol = 0;
                const fadeIn = setInterval(() => {
                    vol = Math.min(vol + 0.02, 0.4);
                    backgroundMusic.volume = vol;
                    if (vol >= 0.4) clearInterval(fadeIn);
                }, 60);
            })
            .catch(err => {
                console.warn('Audio play blocked:', err);
            });
    }
}

// ============================================================
// ENVELOPE OPEN
// ============================================================
envelope.addEventListener('click', function () {
    playMusic();

    // Show photo frame
    photoFrame.classList.remove('hidden');
    photoFrame.style.opacity = '0';
    photoFrame.style.transform = 'scale(0.8) rotate(5deg)';
    setTimeout(() => {
        photoFrame.style.transition = 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
        photoFrame.style.opacity = '1';
        photoFrame.style.transform = 'scale(1) rotate(5deg)';
    }, 150);

    // Animate seal away
    heartSeal.style.transform = 'translate(-50%, -50%) scale(0) rotate(180deg)';
    heartSeal.style.opacity = '0';

    setTimeout(() => {
        frontFlap.style.transform = 'rotateX(180deg)';
        frontFlap.style.zIndex = '1';
    }, 300);

    setTimeout(() => {
        card.style.transform = 'translateY(-160px) scale(1.1)';
        card.style.zIndex = '10';
    }, 600);

    setTimeout(() => {
        envelopeWrapper.style.display = 'none';
        storyContainer.classList.remove('hidden');
        startScene(1);
    }, 1500);
});

// ============================================================
// SCENE MANAGEMENT
// ============================================================
let currentScene = 1;

function startScene(sceneNum) {
    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
    document.getElementById('scene' + sceneNum).classList.add('active');
    currentScene = sceneNum;
}

function nextScene(sceneNum) {
    const current = document.getElementById('scene' + currentScene);
    current.style.opacity = '0';
    current.style.transform = 'translateX(-60px) scale(0.95)';
    current.style.transition = 'all 0.45s ease';

    setTimeout(() => {
        current.classList.remove('active');
        current.style.opacity = '';
        current.style.transform = '';
        document.getElementById('scene' + sceneNum).classList.add('active');
        currentScene = sceneNum;
    }, 450);
}

// ============================================================
// NO BUTTON — 7 ESCALATING PLEAS
// ============================================================
let noCount = 0;

const noResponses = [
    {
        icon: '🥺',
        title: 'Please... just once more?',
        message: `I know that I hurt you, I know that I failed,\nBut the thought of losing you leaves me derailed.\nYou smiled at me once and I felt something true,\nI've never stopped thinking of no one but you.\nSo please don't walk away, give me one chance to try,\nI promise I'll catch you before you can cry.`,
        noLabel: 'Still no...',
        yesLabel: '❤️ Okay, I forgive you'
    },
    {
        icon: '😢',
        title: "I'm literally begging you...",
        message: `I replay our talks every night in my head,\nThe warmth of your laughter, the words that we said.\nI'm not asking forever, just one more start,\nA chance to be careful and gentle with your heart.\nJust let me show you the person I'll be,\nThe one who will always put you before me.`,
        noLabel: 'Not yet...',
        yesLabel: '💕 Fine, one more chance'
    },
    {
        icon: '💔',
        title: 'My heart is breaking...',
        message: `Each time you say no, something inside me breaks,\nLike glass on the floor, from the tiniest shakes.\nI think of the moments we shared, you and I,\nAnd I can't let them fade like the stars in the sky.\nThose memories were just the beginning, I know,\nSo please take my hand and don't let us go.`,
        noLabel: 'I need more time...',
        yesLabel: '🌸 Okay okay, yes'
    },
    {
        icon: '🌧️',
        title: 'Rain feels different without you',
        message: `The rain doesn't feel the same way anymore,\nIt used to be peaceful, now it's just cold to the core.\nI've written your name in a hundred unsent lines,\nSearching for words that could give you the signs.\nI want to be sunshine, not the reason for rain,\nJust say yes once, and I'll erase all the pain.`,
        noLabel: 'Maybe later...',
        yesLabel: "☀️ Let's try again"
    },
    {
        icon: '🌹',
        title: "You're worth fighting for",
        message: `In every world, in every life that I'd live,\nI'd choose you again with everything I could give.\nA thousand universes, a thousand fresh starts,\nAnd every single time, you'd still have my heart.\nYou're worth every fight, every stumble, each fall,\nJust say that you'll let me come back through that wall.`,
        noLabel: "I'm not sure...",
        yesLabel: "💖 Yes, let's do this"
    },
    {
        icon: '🤲',
        title: 'Last request... I promise',
        message: `I'm not perfect, I know, and I never will be,\nBut I'll spend every day trying hard so you see.\nYou deserve someone steady, someone honest and real,\nWho shows up for you and respects how you feel.\nLet me be that person, I'm asking you now,\nI'll prove it each day, I don't care about how.`,
        noLabel: 'Not ready yet...',
        yesLabel: '✨ Alright, yes!'
    },
    {
        icon: '😭',
        title: 'One last time, I promise...',
        message: `I've asked you seven times and I'll ask no more,\nI just want you to know what I'm grateful you're for.\nYou were the best thing that walked into my life,\nThe kind of rare feeling that cuts like a knife.\nWhatever you decide, I hope you find your way,\nBut I'll be right here if you change your mind someday.`,
        noLabel: "No, I'm sorry.",
        yesLabel: '❤️ Yes, I forgive you!'
    }
];

// ============================================================
// YES HANDLER
// ============================================================
function handleYes() {
    const scene5 = document.getElementById('scene5');
    scene5.style.opacity = '0';
    scene5.style.transform = 'scale(0.85)';
    scene5.style.transition = 'all 0.5s ease';

    // Hide any open plea overlay
    const pleaOverlay = document.getElementById('plea-overlay');
    if (pleaOverlay) {
        pleaOverlay.style.opacity = '0';
        pleaOverlay.style.transform = 'scale(0.85)';
    }

    setTimeout(() => {
        storyContainer.classList.add('hidden');
        document.getElementById('teddy-sad').classList.add('hidden');
        document.getElementById('celebration').classList.remove('hidden');
        createConfetti();
        createCelebrationSparkles();

        const phoneNumber = "919422217299";
        const message = encodeURIComponent("Hi! I just saw your beautiful apology website. Yes, I forgive you! ❤️");
        document.getElementById('whatsapp-link').href = `https://wa.me/${phoneNumber}?text=${message}`;

        // Restore background if it was darkened
        document.body.style.background = '';
        document.getElementById('hearts-container').style.display = 'block';
    }, 500);
}

// ============================================================
// NO HANDLER — SHOWS PLEA OVERLAY
// ============================================================
function handleNo() {
    if (noCount < noResponses.length) {
        showPleaOverlay(noResponses[noCount]);
        noCount++;
    } else {
        // Final "no" accepted
        finalNoAccepted();
    }
}

function showPleaOverlay(response) {
    // Remove any existing overlay
    const existing = document.getElementById('plea-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'plea-overlay';
    overlay.innerHTML = `
        <div class="plea-box" id="plea-box">
            <div class="plea-icon">${response.icon}</div>
            <h2 class="plea-title">${response.title}</h2>
            <p class="plea-message">${response.message.replace(/\n/g, '<br>')}</p>
            <div class="plea-buttons">
                <button class="plea-yes-btn" onclick="handleYes()">${response.yesLabel}</button>
                <button class="plea-no-btn" onclick="pleaNo()">${response.noLabel}</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    // Animate in
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            document.getElementById('plea-box').style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Make "no" button smaller each time
    const noBtn = overlay.querySelector('.plea-no-btn');
    const scale = Math.max(0.55, 1 - (noCount * 0.07));
    const opacity = Math.max(0.4, 1 - (noCount * 0.08));
    noBtn.style.transform = `scale(${scale})`;
    noBtn.style.opacity = opacity.toString();
    noBtn.style.transition = 'all 0.3s ease';

    // Shake the scene
    const scene5 = document.getElementById('scene5');
    scene5.style.animation = 'shakeScene 0.5s ease';
    setTimeout(() => { scene5.style.animation = ''; }, 600);
}

function pleaNo() {
    const overlay = document.getElementById('plea-overlay');
    if (overlay) {
        const box = document.getElementById('plea-box');
        box.style.transform = 'translate(-50%, -50%) scale(0.85)';
        box.style.opacity = '0';
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 350);
    }

    if (noCount >= noResponses.length) {
        finalNoAccepted();
    } else {
        handleNo();
    }
}

function finalNoAccepted() {
    const scene5 = document.getElementById('scene5');
    scene5.style.opacity = '0';
    scene5.style.transform = 'scale(0.8)';
    scene5.style.transition = 'all 0.4s ease';

    setTimeout(() => {
        storyContainer.classList.add('hidden');
        document.getElementById('teddy-sad').classList.remove('hidden');

        document.body.style.background = 'radial-gradient(ellipse at center, #1a0a0a 0%, #000 100%)';
        document.getElementById('hearts-container').style.display = 'none';

        const teddyBear = document.querySelector('.teddy-bear');
        if (teddyBear) teddyBear.style.animation = 'sob 0.6s infinite';

        createTears();

        // Update the sad message
        document.querySelector('.sad-message').innerHTML =
            `💔 I understand...<br><span style="font-size:0.85em; opacity:0.7">I'll keep waiting. No matter how long it takes.</span>`;
    }, 400);
}

// ============================================================
// TEARS EFFECT
// ============================================================
function createTears() {
    const teddyScene = document.getElementById('teddy-sad');
    let tearCount = 0;
    const tearInterval = setInterval(() => {
        if (tearCount >= 30) { clearInterval(tearInterval); return; }
        const tear = document.createElement('div');
        tear.className = 'falling-tear';
        tear.style.left = (38 + Math.random() * 24) + '%';
        tear.style.top = '32%';
        tear.style.animationDelay = (Math.random() * 0.3) + 's';
        teddyScene.appendChild(tear);
        setTimeout(() => tear.remove(), 2200);
        tearCount++;
    }, 250);
}

// ============================================================
// RESET
// ============================================================
function resetToEnvelope() {
    noCount = 0;
    const pleaOverlay = document.getElementById('plea-overlay');
    if (pleaOverlay) pleaOverlay.remove();

    document.getElementById('teddy-sad').classList.add('hidden');
    document.body.style.background = '';
    document.getElementById('hearts-container').style.display = 'block';
    envelopeWrapper.style.display = 'block';

    // Reset envelope visuals
    heartSeal.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
    heartSeal.style.opacity = '1';
    frontFlap.style.transform = 'rotateX(0deg)';
    frontFlap.style.zIndex = '5';
    card.style.transform = 'translateY(0) scale(1)';
    card.style.zIndex = '3';

    photoFrame.classList.add('hidden');

    document.querySelectorAll('.scene').forEach(s => {
        s.classList.remove('active');
        s.style.opacity = '';
        s.style.transform = '';
        s.style.transition = '';
        s.style.animation = '';
    });
    startScene(1);
}

// ============================================================
// CONFETTI
// ============================================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b8a', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316'];

    for (let i = 0; i < 180; i++) {
        const el = document.createElement('div');
        el.className = 'confetti';
        el.style.left = Math.random() * 100 + '%';
        el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        el.style.animationDelay = Math.random() * 3 + 's';
        el.style.animationDuration = (Math.random() * 3 + 2.5) + 's';
        el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        el.style.width = (Math.random() * 8 + 6) + 'px';
        el.style.height = (Math.random() * 8 + 6) + 'px';
        container.appendChild(el);
        setTimeout(() => el.remove(), 6000);
    }
}

function createCelebrationSparkles() {
    const celebrationEl = document.getElementById('celebration');
    const sparkles = ['✨', '🌟', '⭐', '💫', '🌸'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sp = document.createElement('div');
            sp.className = 'sparkle-float';
            sp.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sp.style.left = Math.random() * 100 + '%';
            sp.style.top = Math.random() * 100 + '%';
            celebrationEl.appendChild(sp);
            setTimeout(() => sp.remove(), 3000);
        }, i * 200);
    }
}

// ============================================================
// INIT
// ============================================================
window.addEventListener('load', () => {
    createFloatingHearts();
    loadMusicAsBlob();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' && currentScene < 5) nextScene(currentScene + 1);
});

// Touch/swipe
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (dx < -50 && currentScene < 5) nextScene(currentScene + 1);
    if (dx > 50 && currentScene > 1) nextScene(currentScene - 1);
});

console.log("❤️ Website loaded! Good luck, man! 🤞");
