// IBM Trivia Game - JavaScript Logic

// IBM Trivia Questions Database
const triviaQuestions = [
    {
        question: "In what year was IBM founded?",
        options: ["1911", "1924", "1935", "1945"],
        correct: 0,
        explanation: "IBM was founded on June 16, 1911, as the Computing-Tabulating-Recording Company (CTR) and was renamed IBM in 1924."
    },
    {
        question: "What does IBM stand for?",
        options: ["International Business Machines", "Integrated Business Management", "International Banking Machines", "Industrial Business Motors"],
        correct: 0,
        explanation: "IBM stands for International Business Machines Corporation."
    },
    {
        question: "Who is considered the father of IBM's modern success and served as CEO from 1914 to 1956?",
        options: ["Steve Jobs", "Thomas Watson Sr.", "Bill Gates", "Herman Hollerith"],
        correct: 1,
        explanation: "Thomas Watson Sr. transformed IBM into a global technology leader during his 42-year tenure."
    },
    {
        question: "What was IBM's first product line primarily used for?",
        options: ["Personal computers", "Tabulating machines for census data", "Typewriters", "Mainframe computers"],
        correct: 1,
        explanation: "IBM's predecessor company specialized in tabulating machines, which were used for the 1890 U.S. Census."
    },
    {
        question: "What is IBM Watson named after?",
        options: ["A famous scientist", "IBM's first CEO Thomas J. Watson", "Watson and Crick", "Sherlock Holmes' companion"],
        correct: 1,
        explanation: "IBM Watson is named after IBM's founder and first CEO, Thomas J. Watson."
    },
    {
        question: "In what year did IBM's Deep Blue defeat world chess champion Garry Kasparov?",
        options: ["1985", "1997", "2001", "2011"],
        correct: 1,
        explanation: "Deep Blue made history in 1997 by becoming the first computer to defeat a reigning world chess champion in a match."
    },
    {
        question: "What game show did IBM Watson compete on and win in 2011?",
        options: ["Who Wants to Be a Millionaire", "Jeopardy!", "Wheel of Fortune", "The Price is Right"],
        correct: 1,
        explanation: "Watson competed on Jeopardy! in 2011, defeating champions Brad Rutter and Ken Jennings."
    },
    {
        question: "Which of these technologies did IBM NOT pioneer?",
        options: ["Hard disk drive", "Floppy disk", "USB flash drive", "Magnetic stripe card"],
        correct: 2,
        explanation: "While IBM pioneered many storage technologies, the USB flash drive was developed by other companies in the late 1990s."
    },
    {
        question: "What is IBM's quantum computing platform called?",
        options: ["IBM Q", "IBM Quantum", "IBM QuBit", "IBM Quantum Experience"],
        correct: 1,
        explanation: "IBM Quantum (formerly IBM Q) is IBM's quantum computing platform available via the cloud."
    },
    {
        question: "How many Nobel Prize winners have been associated with IBM Research?",
        options: ["2", "4", "6", "8"],
        correct: 2,
        explanation: "Six Nobel Prize winners have been associated with IBM Research, including achievements in physics and chemistry."
    },
    {
        question: "What was the name of IBM's first personal computer released in 1981?",
        options: ["IBM PC", "IBM XT", "IBM AT", "IBM PS/2"],
        correct: 0,
        explanation: "The IBM Personal Computer (IBM PC) was released on August 12, 1981, and became the industry standard."
    },
    {
        question: "Which programming language was developed by IBM in the 1950s for scientific computing?",
        options: ["COBOL", "FORTRAN", "BASIC", "Pascal"],
        correct: 1,
        explanation: "FORTRAN (Formula Translation) was developed by IBM in 1957 and became the first high-level programming language."
    },
    {
        question: "What is IBM's cloud computing platform called?",
        options: ["IBM Cloud", "IBM Azure", "IBM Web Services", "IBM SkyNet"],
        correct: 0,
        explanation: "IBM Cloud (formerly IBM Bluemix) is IBM's cloud computing platform offering IaaS, PaaS, and SaaS."
    },
    {
        question: "In which city is IBM's headquarters located?",
        options: ["New York City, NY", "Armonk, NY", "San Francisco, CA", "Boston, MA"],
        correct: 1,
        explanation: "IBM's global headquarters is located in Armonk, New York, since 1964."
    },
    {
        question: "What does IBM's current slogan 'Let's create' emphasize?",
        options: ["Hardware manufacturing", "Collaboration and innovation", "Cost reduction", "Market dominance"],
        correct: 1,
        explanation: "IBM's 'Let's create' slogan emphasizes collaboration, innovation, and co-creation with clients and partners."
    }
];

// Game State
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let timeBonus = 0;
let playerName = "";
let timer;
let timeLeft = 20;
const QUESTION_TIME = 20;
const BASE_POINTS = 100;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const leaderboardScreen = document.getElementById('leaderboard-screen');

const playerNameInput = document.getElementById('player-name');
const startBtn = document.getElementById('start-btn');
const leaderboardBtn = document.getElementById('leaderboard-btn');

const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const progressFill = document.getElementById('progress-fill');
const timerText = document.getElementById('timer-text');
const timerCircle = document.getElementById('timer-circle');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');

const finalScore = document.getElementById('final-score');
const correctAnswersDisplay = document.getElementById('correct-answers');
const accuracyDisplay = document.getElementById('accuracy');
const timeBonusDisplay = document.getElementById('time-bonus');
const performanceMessage = document.getElementById('performance-message');
const playAgainBtn = document.getElementById('play-again-btn');
const viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');
const shareBtn = document.getElementById('share-btn');

const leaderboardList = document.getElementById('leaderboard-list');
const backToMenuBtn = document.getElementById('back-to-menu-btn');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
leaderboardBtn.addEventListener('click', showLeaderboard);
playAgainBtn.addEventListener('click', resetGame);
viewLeaderboardBtn.addEventListener('click', showLeaderboard);
shareBtn.addEventListener('click', shareScore);
backToMenuBtn.addEventListener('click', showWelcomeScreen);

playerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startQuiz();
});

// Initialize
function init() {
    showWelcomeScreen();
}

// Screen Navigation
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function showWelcomeScreen() {
    showScreen(welcomeScreen);
}

function showQuizScreen() {
    showScreen(quizScreen);
}

function showResultsScreen() {
    showScreen(resultsScreen);
}

function showLeaderboard() {
    showScreen(leaderboardScreen);
    displayLeaderboard();
}

// Start Quiz
function startQuiz() {
    playerName = playerNameInput.value.trim() || 'Anonymous';
    
    // Reset game state
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    timeBonus = 0;
    
    showQuizScreen();
    loadQuestion();
}

// Load Question
function loadQuestion() {
    if (currentQuestion >= triviaQuestions.length) {
        endQuiz();
        return;
    }

    const question = triviaQuestions[currentQuestion];
    
    // Update UI
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${triviaQuestions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    progressFill.style.width = `${((currentQuestion) / triviaQuestions.length) * 100}%`;
    
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    feedback.classList.remove('show', 'correct', 'incorrect');
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Start timer
    startTimer();
}

// Timer
function startTimer() {
    timeLeft = QUESTION_TIME;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerText.textContent = timeLeft;
    
    // Update circle progress
    const circumference = 283; // 2 * PI * 45
    const offset = circumference - (timeLeft / QUESTION_TIME) * circumference;
    timerCircle.style.strokeDashoffset = offset;
    
    // Change color based on time
    timerCircle.classList.remove('warning', 'danger');
    if (timeLeft <= 5) {
        timerCircle.classList.add('danger');
    } else if (timeLeft <= 10) {
        timerCircle.classList.add('warning');
    }
}

function stopTimer() {
    clearInterval(timer);
}

// Handle Answer Selection
function selectAnswer(selectedIndex) {
    stopTimer();
    
    const question = triviaQuestions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));
    
    // Check if correct
    const isCorrect = selectedIndex === question.correct;
    
    if (isCorrect) {
        correctAnswers++;
        
        // Calculate points with time bonus
        const timeBonusPoints = Math.floor((timeLeft / QUESTION_TIME) * 50);
        const questionScore = BASE_POINTS + timeBonusPoints;
        score += questionScore;
        timeBonus += timeBonusPoints;
        
        // Visual feedback
        options[selectedIndex].classList.add('correct');
        showFeedback(true, question.explanation);
    } else {
        // Show correct and incorrect answers
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        showFeedback(false, question.explanation);
    }
    
    // Update score display
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 3000);
}

function handleTimeout() {
    const question = triviaQuestions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    // Disable all options and show correct answer
    options.forEach(opt => opt.classList.add('disabled'));
    options[question.correct].classList.add('correct');
    
    showFeedback(false, `Time's up! ${question.explanation}`);
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 3000);
}

function showFeedback(isCorrect, explanation) {
    feedback.textContent = explanation;
    feedback.classList.add('show', isCorrect ? 'correct' : 'incorrect');
}

// End Quiz
function endQuiz() {
    showResultsScreen();
    
    // Display results
    finalScore.textContent = score;
    correctAnswersDisplay.textContent = correctAnswers;
    accuracyDisplay.textContent = `${Math.round((correctAnswers / triviaQuestions.length) * 100)}%`;
    timeBonusDisplay.textContent = timeBonus;
    
    // Performance message
    const percentage = (correctAnswers / triviaQuestions.length) * 100;
    let message = "";
    
    if (percentage === 100) {
        message = "🎉 Perfect score! You're an IBM expert!";
    } else if (percentage >= 80) {
        message = "🌟 Excellent! You know your IBM history!";
    } else if (percentage >= 60) {
        message = "👍 Good job! You have solid IBM knowledge!";
    } else if (percentage >= 40) {
        message = "📚 Not bad! Keep learning about IBM!";
    } else {
        message = "💪 Keep trying! There's always room to learn more!";
    }
    
    performanceMessage.textContent = message;
    
    // Save to leaderboard
    saveScore();
}

// Leaderboard Functions
function saveScore() {
    const leaderboard = getLeaderboard();
    
    leaderboard.push({
        name: playerName,
        score: score,
        correct: correctAnswers,
        date: new Date().toISOString()
    });
    
    // Sort by score (descending) and keep top 10
    leaderboard.sort((a, b) => b.score - a.score);
    const top10 = leaderboard.slice(0, 10);
    
    localStorage.setItem('ibmTriviaLeaderboard', JSON.stringify(top10));
}

function getLeaderboard() {
    const data = localStorage.getItem('ibmTriviaLeaderboard');
    return data ? JSON.parse(data) : [];
}

function displayLeaderboard() {
    const leaderboard = getLeaderboard();
    
    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div class="leaderboard-empty">No scores yet. Be the first to play!</div>';
        return;
    }
    
    leaderboardList.innerHTML = leaderboard.map((entry, index) => {
        const rankClass = index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : '';
        const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
        
        return `
            <div class="leaderboard-item ${rankClass}">
                <span class="leaderboard-rank">${medal || (index + 1)}</span>
                <span class="leaderboard-name">${entry.name}</span>
                <span class="leaderboard-score">${entry.score}</span>
            </div>
        `;
    }).join('');
}

// Share Score
function shareScore() {
    const text = `I scored ${score} points on the IBM Trivia Challenge! 🎯\n\nCorrect answers: ${correctAnswers}/${triviaQuestions.length}\nAccuracy: ${Math.round((correctAnswers / triviaQuestions.length) * 100)}%\n\nCan you beat my score?`;
    
    if (navigator.share) {
        navigator.share({
            title: 'IBM Trivia Challenge',
            text: text
        }).catch(err => console.log('Share failed:', err));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            alert('Score copied to clipboard! Share it with your friends!');
        }).catch(err => {
            console.log('Copy failed:', err);
            alert(text);
        });
    }
}

// Reset Game
function resetGame() {
    playerNameInput.value = '';
    showWelcomeScreen();
}

// Initialize game on load
init();

// Made with Bob
