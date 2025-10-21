// Wings of Fire Typing Game - JavaScript

// Game State
let gameState = {
    difficulty: 'easy',
    currentText: '',
    currentIndex: 0,
    startTime: null,
    errors: 0,
    correctChars: 0,
    totalChars: 0,
    wpm: 0,
    accuracy: 100,
    score: 0,
    postureReminderInterval: null,
    tipRotationInterval: null
};

// Text Content organized by difficulty - Wings of Fire themed!
const textContent = {
    easy: [
        "Clay was a MudWing dragonet",
        "Tsunami loved the ocean waves",
        "Glory had colorful RainWing scales",
        "Starflight was very smart",
        "Sunny was small but brave",
        "The dragonets were special",
        "Five dragon tribes live in Pyrrhia",
        "Wings of Fire tells their story",
        "Dragons can breathe fire",
        "The prophecy chose five dragonets",
        "Queen Scarlet ruled the SkyWings",
        "The NightWings lived in secret",
        "IceWings had frost breath",
        "SeaWings could breathe underwater",
        "RainWings spit deadly venom",
        "Peril was a fierce SkyWing",
        "Turtle was a gentle SeaWing",
        "Qibli was clever and quick",
        "Winter came from the Ice Kingdom",
        "Moon could read minds"
    ],
    medium: [
        "The Dragonet Prophecy told of five young dragons who would end the war between the tribes of Pyrrhia.",
        "Clay, Tsunami, Glory, Starflight, and Sunny were raised in a cave beneath a mountain, hidden from the world.",
        "Each dragonet came from a different tribe: MudWing, SeaWing, RainWing, NightWing, and SandWing.",
        "The guardians kept them underground, training them for their destiny to fulfill the prophecy.",
        "Queen Scarlet captured the dragonets and forced them to fight in her arena for entertainment.",
        "Glory proved that RainWings were not lazy, showing incredible courage and using her camouflage skills.",
        "Tsunami discovered she was a SeaWing princess and had to navigate the complex politics of her tribe.",
        "Starflight struggled with his destiny, wanting to be brave but often paralyzed by fear and worry.",
        "Sunny believed everyone could be friends and worked hard to bring peace between the warring tribes.",
        "The dragonets escaped their mountain prison and faced the dangerous world of Pyrrhia together.",
        "Peril's firescales made her deadly to touch, but she had a good heart beneath her fearsome exterior.",
        "The Jade Mountain Academy brought together young dragons from all tribes to learn and grow.",
        "Moon's mind-reading powers were a secret she had to keep from the other students at school.",
        "Winter the IceWing learned that honor and tradition were not always more important than friendship.",
        "Qibli's intelligence and quick thinking helped solve problems that strength alone could never handle."
    ],
    hard: [
        "The war between the dragon tribes had raged for generations, destroying families and kingdoms across the continent of Pyrrhia. The SandWing succession crisis began when Queen Oasis was killed, leaving three daughters to fight over the throne: Burn, Blister, and Blaze. Each princess formed alliances with other tribes, dragging everyone into a devastating conflict that seemed to have no end in sight. But the Dragonet Prophecy spoke of five young dragons, born on the brightest night, who would rise to stop the war and choose the true SandWing queen, bringing peace to all the tribes at last.",
        "Deep beneath the mountain, five dragonets grew up knowing nothing of the world outside their cave. Clay the MudWing, Tsunami the SeaWing, Glory the RainWing, Starflight the NightWing, and Sunny the SandWing were raised by guardians who believed in the prophecy with fierce dedication. The Talons of Peace had stolen these eggs from their homes, convinced that only these specific dragonets could fulfill the ancient words. Years of isolation and training prepared them for a destiny they never chose, but when the time came to face their fate, they discovered that the real world was far more complicated than any prophecy could predict.",
        "Glory had always been told she was a replacement dragonet, not part of the original prophecy at all. The RainWings were considered lazy and useless by the other tribes, content to sleep in the sun and eat fruit while war raged around them. But when Glory discovered that RainWings were disappearing from the rainforest, she transformed into a fierce and determined queen. Using her natural camouflage abilities and deadly venom, she proved that RainWings could be just as powerful as any other tribe. Her courage inspired her tribe to wake up and defend themselves, showing that even the most peaceful dragons could become warriors when protecting those they loved.",
        "The NightWings had cultivated a reputation for mysterious powers and dark prophecies, but Starflight discovered the truth was far sadder than anyone knew. His tribe had been living on a volcanic island that was slowly dying, desperate to find a new home but too proud to ask for help. They had manipulated events across Pyrrhia, including the Dragonet Prophecy itself, hoping to use the war as a distraction while they invaded the RainWing kingdom. When Starflight learned of his tribe's plans, he faced an impossible choice between loyalty to his tribe and doing what was right. His decision to stand with his friends, even against his own kind, showed true courage beyond any prophecy."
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

// Start Game Function
function startGame(difficulty) {
    gameState.difficulty = difficulty;
    resetGame();
    showScreen('game-screen');

    // Get random text for this difficulty
    gameState.currentText = getRandomText(difficulty);
    displayText();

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

// Get random text based on difficulty
function getRandomText(difficulty) {
    const texts = textContent[difficulty];
    return texts[Math.floor(Math.random() * texts.length)];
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
        } else {
            gameState.errors++;
            // Visual feedback - shake the input
            input.style.animation = 'shake 0.3s';
            setTimeout(() => input.style.animation = '', 300);
        }

        // Update display
        displayText();
        updateStats();
        updateProgress();

        // Check if completed
        if (gameState.currentIndex === targetText.length) {
            completeGame();
        }
    }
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

    // Determine dragon rank
    const rank = getDragonRank(gameState.score);

    // Display results
    document.getElementById('final-wpm').textContent = gameState.wpm;
    document.getElementById('final-accuracy').textContent = gameState.accuracy + '%';
    document.getElementById('final-score').textContent = gameState.score;

    const rankDisplay = document.getElementById('dragon-rank');
    rankDisplay.innerHTML = `
        <div style="font-size: 4em; margin-bottom: 10px;">${rank.emoji}</div>
        <div style="font-size: 1.5em; color: #667eea; font-weight: bold;">${rank.rank}</div>
    `;

    // Show results screen
    showScreen('results-screen');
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

    gameState = {
        difficulty: gameState.difficulty,
        currentText: '',
        currentIndex: 0,
        startTime: null,
        errors: 0,
        correctChars: 0,
        totalChars: 0,
        wpm: 0,
        accuracy: 100,
        score: 0,
        postureReminderInterval: null,
        tipRotationInterval: null
    };

    // Reset displays
    document.getElementById('wpm').textContent = '0';
    document.getElementById('accuracy').textContent = '100%';
    document.getElementById('score').textContent = '0';
    document.getElementById('progress-fill').style.width = '0%';
    document.getElementById('player-name').value = '';
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    showMainMenu();
});
