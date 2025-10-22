// Wings of Fire Typing Game - JavaScript

// Game State
let gameState = {
    difficulty: 'easy',
    currentLevel: 1,
    currentText: '',
    currentIndex: 0,
    startTime: null,
    errors: 0,
    correctChars: 0,
    totalChars: 0,
    wpm: 0,
    accuracy: 100,
    score: 0,
    combo: 0,
    maxCombo: 0,
    postureReminderInterval: null,
    tipRotationInterval: null,
    dragonPosition: 0
};

// Text Content organized by difficulty - Wings of Fire themed!
// Each difficulty has exactly 10 levels
const textContent = {
    easy: [
        "Clay was a MudWing dragonet",
        "Tsunami loved the ocean waves",
        "Glory had colorful RainWing scales",
        "Starflight was very smart and liked scrolls",
        "Sunny was small but brave and kind",
        "The dragonets were special and strong",
        "Five dragon tribes live in Pyrrhia together",
        "Wings of Fire tells an amazing dragon story",
        "Queen Scarlet ruled the fierce SkyWings",
        "The prophecy will bring peace to all tribes"
    ],
    medium: [
        "The Dragonet Prophecy told of five young dragons who would end the war between the tribes of Pyrrhia.",
        "Clay, Tsunami, Glory, Starflight, and Sunny were raised in a cave beneath a mountain, hidden from the world.",
        "Each dragonet came from a different tribe: MudWing, SeaWing, RainWing, NightWing, and SandWing.",
        "The guardians kept them underground, training them for their destiny to fulfill the prophecy.",
        "Queen Scarlet captured the dragonets and forced them to fight in her arena for entertainment.",
        "Glory proved that RainWings were not lazy, showing incredible courage and using her camouflage skills.",
        "Tsunami discovered she was a SeaWing princess and had to navigate the complex politics of her tribe.",
        "Peril's firescales made her deadly to touch, but she had a good heart beneath her fearsome exterior.",
        "The Jade Mountain Academy brought together young dragons from all tribes to learn and grow together.",
        "Qibli's intelligence and quick thinking helped solve problems that strength alone could never handle."
    ],
    hard: [
        "The war between the dragon tribes had raged for generations, destroying families and kingdoms across the continent of Pyrrhia. The SandWing succession crisis began when Queen Oasis was killed, leaving three daughters to fight over the throne: Burn, Blister, and Blaze.",
        "Deep beneath the mountain, five dragonets grew up knowing nothing of the world outside their cave. Clay the MudWing, Tsunami the SeaWing, Glory the RainWing, Starflight the NightWing, and Sunny the SandWing were raised by guardians who believed in the prophecy with fierce dedication.",
        "Glory had always been told she was a replacement dragonet, not part of the original prophecy at all. The RainWings were considered lazy and useless by the other tribes, content to sleep in the sun and eat fruit while war raged around them.",
        "The NightWings had cultivated a reputation for mysterious powers and dark prophecies, but Starflight discovered the truth was far sadder than anyone knew. His tribe had been living on a volcanic island that was slowly dying, desperate to find a new home.",
        "Tsunami's royal heritage as a SeaWing princess came with responsibilities she never expected. The underwater palace held secrets and dangers, and her mother Queen Coral was both powerful and overprotective, making it difficult for Tsunami to find her own path.",
        "Clay discovered his true strength wasn't in fighting but in protecting others. As a MudWing bigwings, his instinct to care for his siblings made him the heart of the dragonet group, even when they faced impossible odds in the SkyWing arena.",
        "Sunny's unusual appearance made other SandWings suspicious, but her optimism and belief in peace never wavered. She worked tirelessly to bring the warring tribes together, convinced that friendship and understanding could succeed where fighting had failed.",
        "The Jade Mountain Academy represented a new era where young dragons from all tribes could learn together in peace. Moon's secret mind-reading abilities made school challenging, but also helped her prevent disasters and forge unlikely friendships.",
        "Winter struggled between his IceWing upbringing that valued cold perfection and the warmth of true friendship he found at Jade Mountain. Choosing between family honor and his own beliefs became the hardest test he ever faced.",
        "Qibli's quick wit and strategic thinking made him invaluable to his friends, but his past in the Scorpion Den haunted him. He worked hard to prove he was more than just a smart orphan, that he could be a hero in his own right."
    ]
};

// Typing tips that rotate during gameplay
const typingTips = [
    "Keep your fingers on the home row (ASDF JKL;)",
    "Use the correct finger for each key",
    "Look at the screen, not your hands",
    "Keep your wrists straight and relaxed",
    "Use a gentle touch - don't pound the keys",
    "Take breaks to rest your hands",
    "Practice makes perfect - keep typing!",
    "Sit up straight like a proud dragon",
    "Keep your feet flat on the floor",
    "Position the screen at eye level"
];

// Dragon rank system based on performance
const dragonRanks = [
    { minScore: 0, rank: "Dragonet in Training", emoji: "🥚" },
    { minScore: 50, rank: "Young Dragon", emoji: "🐲" },
    { minScore: 100, rank: "Skilled Dragon", emoji: "🐉" },
    { minScore: 200, rank: "Dragon Warrior", emoji: "⚔️" },
    { minScore: 300, rank: "Dragon Guardian", emoji: "🛡️" },
    { minScore: 400, rank: "Dragon Champion", emoji: "🏆" },
    { minScore: 500, rank: "Dragon Queen", emoji: "👑" }
];

// Posture reminders that appear during gameplay
const postureReminders = [
    "🐉 Remember: Sit up straight and keep your wrists level!",
    "✋ Check your hand position - fingers curved like holding a ball!",
    "👀 Look at the screen, not your fingers!",
    "🪑 Are your feet flat on the floor? Check your posture!",
    "💪 Keep your shoulders relaxed, not hunched!",
    "🎯 Home row position: ASDF for left hand, JKL; for right hand!",
    "⏸️ Take a deep breath and relax your hands!",
    "🌟 Great job! Keep that excellent posture!"
];

// Achievement badges
const achievements = [
    { id: 'speed_demon', name: 'Speed Demon', emoji: '⚡', condition: (stats) => stats.wpm >= 40, description: 'Type 40+ WPM' },
    { id: 'accuracy_master', name: 'Accuracy Master', emoji: '🎯', condition: (stats) => stats.accuracy >= 95, description: '95%+ Accuracy' },
    { id: 'perfect_round', name: 'Perfect!', emoji: '💯', condition: (stats) => stats.accuracy === 100, description: '100% Accuracy' },
    { id: 'combo_king', name: 'Combo King', emoji: '🔥', condition: (stats) => stats.maxCombo >= 20, description: '20+ Combo' },
    { id: 'fast_learner', name: 'Fast Learner', emoji: '🌟', condition: (stats) => stats.wpm >= 30 && stats.accuracy >= 90, description: '30+ WPM & 90%+ Accuracy' },
    { id: 'dragon_master', name: 'Dragon Master', emoji: '👑', condition: (stats) => stats.wpm >= 50 && stats.accuracy >= 95, description: '50+ WPM & 95%+ Accuracy' }
];

// Level names for each difficulty
const levelNames = {
    easy: ['Egg', 'Hatchling', 'Dragonet', 'Young', 'Flier', 'Hunter', 'Warrior', 'Guardian', 'Champion', 'Legend'],
    medium: ['Scroll 1', 'Scroll 2', 'Scroll 3', 'Scroll 4', 'Scroll 5', 'Scroll 6', 'Scroll 7', 'Scroll 8', 'Scroll 9', 'Scroll 10'],
    hard: ['Book 1', 'Book 2', 'Book 3', 'Book 4', 'Book 5', 'Book 6', 'Book 7', 'Book 8', 'Book 9', 'Book 10']
};

// Progress Management
function getProgress() {
    const stored = localStorage.getItem('wof-typing-progress');
    return stored ? JSON.parse(stored) : {
        easy: { unlockedLevel: 1, stars: {} },
        medium: { unlockedLevel: 1, stars: {} },
        hard: { unlockedLevel: 1, stars: {} }
    };
}

function saveProgress(difficulty, level, stars) {
    const progress = getProgress();
    progress[difficulty].stars[level] = Math.max(progress[difficulty].stars[level] || 0, stars);
    if (level === progress[difficulty].unlockedLevel && level < 10) {
        progress[difficulty].unlockedLevel = level + 1;
    }
    localStorage.setItem('wof-typing-progress', JSON.stringify(progress));
}

function getStarRating(wpm, accuracy) {
    if (accuracy === 100 && wpm >= 40) return 3;
    if (accuracy >= 95 && wpm >= 30) return 3;
    if (accuracy >= 90 && wpm >= 20) return 2;
    if (accuracy >= 80) return 1;
    return 1;
}

// Screen Navigation Functions
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showMainMenu() {
    showScreen('main-menu');
    resetGame();
}

function showTutorial() {
    showScreen('tutorial-screen');
}

function showLeaderboard() {
    showScreen('leaderboard-screen');
    showLeaderboardTab('easy');
}

function showLevelSelect(difficulty) {
    gameState.difficulty = difficulty;
    showScreen('level-select-screen');
    renderLevelSelect();
}

function renderLevelSelect() {
    const progress = getProgress();
    const difficultyProgress = progress[gameState.difficulty];
    const levelGrid = document.getElementById('level-grid');

    let html = '';
    for (let i = 1; i <= 10; i++) {
        const isLocked = i > difficultyProgress.unlockedLevel;
        const stars = difficultyProgress.stars[i] || 0;
        const levelName = levelNames[gameState.difficulty][i - 1];

        html += `
            <div class="level-card ${isLocked ? 'locked' : ''}" onclick="${isLocked ? '' : `startLevel(${i})`}">
                <div class="level-number">${i}</div>
                <div class="level-name">${levelName}</div>
                ${isLocked ? '<div class="lock-icon">🔒</div>' : `
                    <div class="star-display">
                        ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}
                    </div>
                `}
            </div>
        `;
    }

    levelGrid.innerHTML = html;
}

// Start Game Function
function startGame(difficulty) {
    showLevelSelect(difficulty);
}

function startLevel(level) {
    gameState.currentLevel = level;
    resetGame();
    showScreen('game-screen');

    // Get text for this specific level
    gameState.currentText = textContent[gameState.difficulty][level - 1];
    displayText();

    // Update level display
    document.getElementById('current-level-display').textContent =
        `Level ${level}: ${levelNames[gameState.difficulty][level - 1]}`;

    // Reset dragon position
    gameState.dragonPosition = 0;
    updateDragonPosition();

    // Enable input and focus
    const input = document.getElementById('typing-input');
    input.disabled = false;
    input.value = '';
    input.focus();

    // Start the game
    gameState.startTime = Date.now();

    // Start posture reminders (every 30 seconds)
    gameState.postureReminderInterval = setInterval(showPostureReminder, 30000);

    // Rotate typing tips (every 10 seconds)
    gameState.tipRotationInterval = setInterval(rotateTip, 10000);

    // Add input event listener
    input.addEventListener('input', handleTyping);
}

// Display text with character highlighting
function displayText() {
    const textDisplay = document.getElementById('target-text');
    const text = gameState.currentText;
    const currentIndex = gameState.currentIndex;

    let html = '';
    for (let i = 0; i < text.length; i++) {
        let className = '';
        if (i < currentIndex) {
            className = 'correct';
        } else if (i === currentIndex) {
            className = 'current';
        }
        html += `<span class="${className}">${text[i]}</span>`;
    }

    textDisplay.innerHTML = html;
}

// Handle typing input
function handleTyping(event) {
    const input = event.target;
    const typedText = input.value;
    const targetText = gameState.currentText;

    // Check if typed character matches
    if (typedText.length > gameState.currentIndex) {
        const typedChar = typedText[gameState.currentIndex];
        const targetChar = targetText[gameState.currentIndex];

        gameState.totalChars++;

        if (typedChar === targetChar) {
            gameState.correctChars++;
            gameState.currentIndex++;
            gameState.combo++;
            gameState.maxCombo = Math.max(gameState.maxCombo, gameState.combo);

            // Show combo effect
            if (gameState.combo > 0 && gameState.combo % 5 === 0) {
                showComboEffect(gameState.combo);
            }

            // Create particle effect for correct keystroke
            createParticle(event.target);
        } else {
            gameState.errors++;
            gameState.combo = 0; // Reset combo on error

            // Visual feedback - shake the input
            input.style.animation = 'shake 0.3s';
            setTimeout(() => input.style.animation = '', 300);
        }

        // Update display
        displayText();
        updateStats();
        updateProgress();
        updateDragonPosition();
        updateComboDisplay();

        // Check if completed
        if (gameState.currentIndex === targetText.length) {
            completeGame();
        }
    }
}

// Update dragon position
function updateDragonPosition() {
    const progress = (gameState.currentIndex / gameState.currentText.length) * 100;
    gameState.dragonPosition = progress;
    const dragon = document.getElementById('flying-dragon');
    if (dragon) {
        dragon.style.left = `${progress}%`;
    }
}

// Show combo effect
function showComboEffect(combo) {
    const comboPopup = document.getElementById('combo-popup');
    if (comboPopup) {
        comboPopup.textContent = `${combo} Combo! 🔥`;
        comboPopup.classList.add('show');
        setTimeout(() => {
            comboPopup.classList.remove('show');
        }, 1000);
    }
}

// Update combo display
function updateComboDisplay() {
    const comboElement = document.getElementById('combo-counter');
    if (comboElement) {
        comboElement.textContent = gameState.combo > 0 ? `${gameState.combo}x Combo` : '';
        if (gameState.combo >= 10) {
            comboElement.classList.add('fire');
        } else {
            comboElement.classList.remove('fire');
        }
    }
}

// Create particle effect
function createParticle(element) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];

    const rect = element.getBoundingClientRect();
    particle.style.left = rect.left + Math.random() * rect.width + 'px';
    particle.style.top = rect.top + 'px';

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
}

// Add shake animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Update statistics display
function updateStats() {
    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60; // in minutes
    const wordsTyped = gameState.correctChars / 5; // Standard: 5 chars = 1 word
    gameState.wpm = Math.round(wordsTyped / timeElapsed) || 0;

    gameState.accuracy = gameState.totalChars > 0
        ? Math.round((gameState.correctChars / gameState.totalChars) * 100)
        : 100;

    gameState.score = Math.round(gameState.wpm * (gameState.accuracy / 100));

    document.getElementById('wpm').textContent = gameState.wpm;
    document.getElementById('accuracy').textContent = gameState.accuracy + '%';
    document.getElementById('score').textContent = gameState.score;
}

// Update progress bar
function updateProgress() {
    const progress = (gameState.currentIndex / gameState.currentText.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
}

// Show posture reminder
function showPostureReminder() {
    const reminder = document.getElementById('posture-reminder');
    const randomReminder = postureReminders[Math.floor(Math.random() * postureReminders.length)];

    reminder.querySelector('p').textContent = randomReminder;
    reminder.classList.remove('hidden');

    // Hide after 5 seconds
    setTimeout(() => {
        reminder.classList.add('hidden');
    }, 5000);
}

// Rotate typing tips
function rotateTip() {
    const tip = typingTips[Math.floor(Math.random() * typingTips.length)];
    document.getElementById('current-tip').textContent = tip;
}

// Complete game
function completeGame() {
    // Stop intervals
    if (gameState.postureReminderInterval) {
        clearInterval(gameState.postureReminderInterval);
    }
    if (gameState.tipRotationInterval) {
        clearInterval(gameState.tipRotationInterval);
    }

    // Disable input
    document.getElementById('typing-input').disabled = true;

    // Show results
    showResults();
}

// Show results screen
function showResults() {
    // Calculate final stats
    updateStats();

    // Calculate star rating
    const stars = getStarRating(gameState.wpm, gameState.accuracy);

    // Save progress
    saveProgress(gameState.difficulty, gameState.currentLevel, stars);

    // Determine dragon rank
    const rank = getDragonRank(gameState.score);

    // Check for achievements
    const earnedAchievements = achievements.filter(ach =>
        ach.condition({ wpm: gameState.wpm, accuracy: gameState.accuracy, maxCombo: gameState.maxCombo })
    );

    // Display results
    document.getElementById('final-wpm').textContent = gameState.wpm;
    document.getElementById('final-accuracy').textContent = gameState.accuracy + '%';
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-combo').textContent = gameState.maxCombo;

    // Display stars
    const starsDisplay = document.getElementById('stars-earned');
    starsDisplay.innerHTML = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);

    const rankDisplay = document.getElementById('dragon-rank');
    rankDisplay.innerHTML = `
        <div style="font-size: 4em; margin-bottom: 10px;">${rank.emoji}</div>
        <div style="font-size: 1.5em; color: #667eea; font-weight: bold;">${rank.rank}</div>
    `;

    // Display achievements
    const achievementsDisplay = document.getElementById('achievements-earned');
    if (earnedAchievements.length > 0) {
        achievementsDisplay.innerHTML = earnedAchievements.map(ach =>
            `<div class="achievement-badge">
                <span class="achievement-emoji">${ach.emoji}</span>
                <span class="achievement-name">${ach.name}</span>
            </div>`
        ).join('');
    } else {
        achievementsDisplay.innerHTML = '<p style="color: #999;">No achievements this round. Keep trying!</p>';
    }

    // Show celebration effect
    if (stars === 3) {
        showCelebration();
    }

    // Update next level button
    const nextLevelBtn = document.getElementById('next-level-btn');
    if (gameState.currentLevel < 10) {
        nextLevelBtn.style.display = 'inline-block';
        nextLevelBtn.onclick = () => startLevel(gameState.currentLevel + 1);
    } else {
        nextLevelBtn.style.display = 'none';
    }

    // Show results screen
    showScreen('results-screen');
}

// Show celebration effect
function showCelebration() {
    const celebrationContainer = document.getElementById('celebration-container');
    if (celebrationContainer) {
        celebrationContainer.classList.add('active');

        // Create multiple celebration particles
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'celebration-particle';
                particle.textContent = ['🎉', '🎊', '⭐', '✨', '🌟', '💫', '🏆'][Math.floor(Math.random() * 7)];
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 0.5 + 's';
                celebrationContainer.appendChild(particle);

                setTimeout(() => particle.remove(), 3000);
            }, i * 50);
        }

        setTimeout(() => {
            celebrationContainer.classList.remove('active');
        }, 3000);
    }
}

// Get dragon rank based on score
function getDragonRank(score) {
    for (let i = dragonRanks.length - 1; i >= 0; i--) {
        if (score >= dragonRanks[i].minScore) {
            return dragonRanks[i];
        }
    }
    return dragonRanks[0];
}

// Save score to leaderboard
function saveScore() {
    const nameInput = document.getElementById('player-name');
    const playerName = nameInput.value.trim();

    if (!playerName) {
        alert('Please enter your dragon name!');
        nameInput.focus();
        return;
    }

    // Get existing leaderboard
    const leaderboard = getLeaderboard();

    // Add new score
    const newEntry = {
        name: playerName,
        difficulty: gameState.difficulty,
        wpm: gameState.wpm,
        accuracy: gameState.accuracy,
        score: gameState.score,
        date: new Date().toISOString()
    };

    leaderboard.push(newEntry);

    // Save to localStorage
    localStorage.setItem('wof-typing-leaderboard', JSON.stringify(leaderboard));

    // Show leaderboard
    showLeaderboard();
}

// Get leaderboard from localStorage
function getLeaderboard() {
    const stored = localStorage.getItem('wof-typing-leaderboard');
    return stored ? JSON.parse(stored) : [];
}

// Show leaderboard tab
function showLeaderboardTab(difficulty) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Get and filter leaderboard
    const leaderboard = getLeaderboard();
    const filtered = leaderboard
        .filter(entry => entry.difficulty === difficulty)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10); // Top 10

    // Display leaderboard
    const listElement = document.getElementById('leaderboard-list');

    if (filtered.length === 0) {
        listElement.innerHTML = `
            <div class="empty-leaderboard">
                <p>No scores yet! Be the first dragon to set a record!</p>
            </div>
        `;
        return;
    }

    let html = '';
    filtered.forEach((entry, index) => {
        const rank = index + 1;
        const topClass = rank <= 3 ? `top-${rank}` : '';
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '';

        html += `
            <div class="leaderboard-entry ${topClass}">
                <div class="entry-rank">${medal || rank}</div>
                <div class="entry-name">${escapeHtml(entry.name)}</div>
                <div class="entry-stats">
                    <div class="entry-stat">
                        <span class="entry-stat-label">WPM</span>
                        <span class="entry-stat-value">${entry.wpm}</span>
                    </div>
                    <div class="entry-stat">
                        <span class="entry-stat-label">Accuracy</span>
                        <span class="entry-stat-value">${entry.accuracy}%</span>
                    </div>
                    <div class="entry-stat">
                        <span class="entry-stat-label">Score</span>
                        <span class="entry-stat-value">${entry.score}</span>
                    </div>
                </div>
            </div>
        `;
    });

    listElement.innerHTML = html;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Quit game
function quitGame() {
    if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        showMainMenu();
    }
}

// Reset game state
function resetGame() {
    if (gameState.postureReminderInterval) {
        clearInterval(gameState.postureReminderInterval);
    }
    if (gameState.tipRotationInterval) {
        clearInterval(gameState.tipRotationInterval);
    }

    const currentDifficulty = gameState.difficulty;
    const currentLevel = gameState.currentLevel;

    gameState = {
        difficulty: currentDifficulty,
        currentLevel: currentLevel,
        currentText: '',
        currentIndex: 0,
        startTime: null,
        errors: 0,
        correctChars: 0,
        totalChars: 0,
        wpm: 0,
        accuracy: 100,
        score: 0,
        combo: 0,
        maxCombo: 0,
        postureReminderInterval: null,
        tipRotationInterval: null,
        dragonPosition: 0
    };

    // Reset displays
    const wpmEl = document.getElementById('wpm');
    const accuracyEl = document.getElementById('accuracy');
    const scoreEl = document.getElementById('score');
    const progressEl = document.getElementById('progress-fill');
    const comboEl = document.getElementById('combo-counter');

    if (wpmEl) wpmEl.textContent = '0';
    if (accuracyEl) accuracyEl.textContent = '100%';
    if (scoreEl) scoreEl.textContent = '0';
    if (progressEl) progressEl.style.width = '0%';
    if (comboEl) comboEl.textContent = '';
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    showMainMenu();
});
