// Love Jar - Random Love Notes
const loveNotes = [
    "Your voice makes my heart skip a beat every single time",
    "I love how you believe in my dreams like they're your own",
    "The way you said 'I love you' first made me feel so safe",
    "Your eyes are like galaxies I could get lost in forever",
    "Every time you smile, my whole world lights up",
    "I love how clingy you are, it makes me feel so wanted",
    "Your sweetness is unmatched, you're the kindest person I know",
    "The way you tease me is so cute, it makes me smile every time",
    "I could listen to you talk about anything for hours",
    "You make me want to be a better person every single day",
    "I love how playful you are, you make everything fun",
    "Your hair is so beautiful, everything about you is perfect",
    "When we finally make it, I'll look at you and remember you always believed",
    "You're not just my girlfriend, you're my best friend",
    "I love how romantic you are, the way you love is so pure",
    "Distance means nothing when you mean everything",
    "Every day with you feels like a blessing",
    "You make me laugh like nobody else can",
    "I fall for you more and more every single day",
    "Your support means the world to me, you lift me up",
    "I can't wait for the day I can hold you in my arms",
    "You're my motivation to chase my dreams",
    "I love our late night conversations, they mean everything",
    "You understand me in ways nobody else does",
    "Your kindness touches my heart every day",
    "I love how we caught on so quickly, like we were meant to be",
    "You're my partner, my love, my everything",
    "When I think about the future, I see you right there with me",
    "You make me feel complete",
    "I love how you're always there for me no matter what",
    "Your beauty isn't just in your looks, it's in your soul",
    "I could talk to you forever and never get bored",
    "You're the most gorgeous person I've ever seen",
    "I love how much you care about me",
    "Every moment with you is a memory I treasure",
    "You make my heart feel so full of love",
    "I'm so lucky to have you in my life",
    "You're my dream girl in every single way",
    "I love how we can be silly together",
    "Your personality is absolutely perfect",
    "I can't imagine my life without you anymore",
    "You're adorable in every way possible",
    "I love planning our future together",
    "You make me believe in us every single day",
    "Your love makes me the happiest person alive",
    "I promise to always be there for you",
    "You're everything I've ever wanted and more",
    "I love you more than words can ever express",
    "Together we're unstoppable, and I believe that with all my heart",
    "You're my forever and always"
];

let notesShown = 0;
let usedNotes = [];

function showRandomNote() {
    const noteText = document.getElementById('noteText');
    const notePaper = document.querySelector('.note-paper');
    const noteCounter = document.getElementById('noteCounter');
    const jar = document.getElementById('loveJar');

    // Shake jar animation
    jar.style.animation = 'none';
    setTimeout(() => {
        jar.style.animation = '';
    }, 10);

    // Get random note that hasn't been shown yet
    let availableNotes = loveNotes.filter((note, index) => !usedNotes.includes(index));

    // Reset if all notes have been shown
    if (availableNotes.length === 0) {
        usedNotes = [];
        availableNotes = loveNotes;
    }

    const randomIndex = Math.floor(Math.random() * loveNotes.length);
    while (usedNotes.includes(randomIndex) && usedNotes.length < loveNotes.length) {
        randomIndex = Math.floor(Math.random() * loveNotes.length);
    }

    usedNotes.push(randomIndex);
    const selectedNote = loveNotes[randomIndex];

    // Remove animation class
    notePaper.classList.remove('show');

    // Add animation after short delay
    setTimeout(() => {
        noteText.textContent = selectedNote;
        notePaper.classList.add('show');
        notesShown++;
        noteCounter.textContent = `Notes pulled: ${notesShown}`;
    }, 100);
}

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (!section.classList.contains('hero')) {
            observer.observe(section);
        }
    });

    // Add dynamic sparkles
    createSparkles();

    // Add more floating hearts periodically
    setInterval(createFloatingHeart, 3000);

    // Cat interaction
    setupCatInteraction();

    // Love Jar interaction
    const jar = document.getElementById('loveJar');
    if (jar) {
        jar.addEventListener('click', showRandomNote);
    }
});

// Create sparkles randomly
function createSparkles() {
    const hero = document.querySelector('.hero');

    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        hero.appendChild(sparkle);
    }
}

// Create floating hearts
function createFloatingHeart() {
    const sections = document.querySelectorAll('section');
    const randomSection = sections[Math.floor(Math.random() * sections.length)];

    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 90 + '%';
    heart.style.bottom = '0';
    heart.style.animationDelay = '0s';

    randomSection.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Cat interaction - meow when tapped
function setupCatInteraction() {
    const cat = document.querySelector('.cat');
    let meowCount = 0;

    cat.addEventListener('click', () => {
        meowCount++;

        // Create a meow text
        const meow = document.createElement('div');
        meow.style.position = 'fixed';
        meow.style.bottom = '110px';
        meow.style.right = '30px';
        meow.style.fontSize = '1.5rem';
        meow.style.color = '#FFD700';
        meow.style.fontWeight = 'bold';
        meow.style.zIndex = '1001';
        meow.style.animation = 'fadeInUp 0.5s ease-out';
        meow.style.textShadow = '2px 2px 10px rgba(0,0,0,0.5)';

        const meowTexts = ['Meow! 🐱', 'Purr... 💕', 'Mrow! ✨', 'Nya~ 💖'];
        meow.textContent = meowTexts[meowCount % meowTexts.length];

        document.body.appendChild(meow);

        // Make cat jump
        cat.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            cat.style.transform = 'translateY(0)';
        }, 300);

        // Remove meow text
        setTimeout(() => {
            meow.style.opacity = '0';
            setTimeout(() => meow.remove(), 500);
        }, 2000);
    });
}

// Smooth scroll for any internal links (if added later)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }

    lastScroll = scrolled;
});

// Add lily blooming effect on scroll
const lilies = document.querySelectorAll('.lily');
window.addEventListener('scroll', () => {
    lilies.forEach((lily, index) => {
        const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        const rotation = scrollPercent * 360 * (index + 1);
        lily.style.transform = `translateY(-20px) rotate(${rotation}deg) scale(${1 + scrollPercent * 0.5})`;
    });
});

// Easter egg: Konami code for extra hearts
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-8);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        heartExplosion();
    }
});

function heartExplosion() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 100);
    }
}

// Add touch feedback for mobile
document.querySelectorAll('.beautiful-list li, .highlight-box, .content-section').forEach(element => {
    element.addEventListener('touchstart', function () {
        this.style.transform = 'scale(0.98)';
    });

    element.addEventListener('touchend', function () {
        this.style.transform = 'scale(1)';
    });
});

// Console message (easter egg for if she opens dev tools)
console.log('%c💖 Hey beautiful! 💖', 'color: #FFD700; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cI love you so much! 🌹', 'color: #FF69B4; font-size: 18px; font-weight: bold;');
console.log('%c- Your loving boyfriend 💕', 'color: #800020; font-size: 16px; font-style: italic;');
