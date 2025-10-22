// Course content data
const courseContent = {
    html: {
        title: 'HTML Basics',
        content: `
            <h2>HTML Basics</h2>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/qz0aGYrrlhU" allowfullscreen></iframe>
            </div>
            <h3>What is HTML?</h3>
            <p>HTML (HyperText Markup Language) is the standard markup language for creating web pages.</p>
            <h3>Basic Structure</h3>
            <pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;Page Title&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;My First Heading&lt;/h1&gt;
    &lt;p&gt;My first paragraph.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
            <h3>Common Tags</h3>
            <ul>
                <li>&lt;h1&gt; to &lt;h6&gt; - Headings</li>
                <li>&lt;p&gt; - Paragraph</li>
                <li>&lt;a&gt; - Links</li>
                <li>&lt;img&gt; - Images</li>
                <li>&lt;div&gt; - Container</li>
            </ul>
        `
    },
    css: {
        title: 'CSS Styling',
        content: `
            <h2>CSS Styling</h2>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/1PnVor36_40" allowfullscreen></iframe>
            </div>
            <h3>What is CSS?</h3>
            <p>CSS (Cascading Style Sheets) is used to style and layout web pages.</p>
            <h3>CSS Syntax</h3>
            <pre>selector {
    property: value;
}</pre>
            <h3>Ways to Add CSS</h3>
            <ul>
                <li>Inline - Using style attribute</li>
                <li>Internal - Using &lt;style&gt; tag</li>
                <li>External - Using .css file</li>
            </ul>
            <h3>Common Properties</h3>
            <ul>
                <li>color - Text color</li>
                <li>background - Background color</li>
                <li>font-size - Text size</li>
                <li>margin - Outside spacing</li>
                <li>padding - Inside spacing</li>
            </ul>
        `
    },
    javascript: {
        title: 'JavaScript',
        content: `
            <h2>JavaScript</h2>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/W6NZfCO5SIk" allowfullscreen></iframe>
            </div>
            <h3>What is JavaScript?</h3>
            <p>JavaScript is a programming language that adds interactivity to websites.</p>
            <h3>Variables</h3>
            <pre>let name = "John";
const age = 25;
var city = "New York";</pre>
            <h3>Functions</h3>
            <pre>function greet(name) {
    return "Hello " + name;
}</pre>
            <h3>DOM Manipulation</h3>
            <pre>document.getElementById("demo").innerHTML = "Hello";</pre>
            <h3>Events</h3>
            <ul>
                <li>onclick - Click event</li>
                <li>onload - Page load</li>
                <li>onchange - Input change</li>
            </ul>
        `
    },
    responsive: {
        title: 'Responsive Design',
        content: `
            <h2>Responsive Design</h2>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/srvUrASNj0s" allowfullscreen></iframe>
            </div>
            <h3>What is Responsive Design?</h3>
            <p>Responsive design ensures websites work on all devices and screen sizes.</p>
            <h3>Viewport Meta Tag</h3>
            <pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</pre>
            <h3>Media Queries</h3>
            <pre>@media (max-width: 768px) {
    .container {
        width: 100%;
    }
}</pre>
            <h3>Flexible Layouts</h3>
            <ul>
                <li>Use percentages instead of fixed widths</li>
                <li>CSS Flexbox for flexible layouts</li>
                <li>CSS Grid for complex layouts</li>
                <li>Responsive images with max-width: 100%</li>
            </ul>
        `
    },
    accessibility: {
        title: 'Web Accessibility',
        content: `
            <h2>Web Accessibility</h2>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/3f31oufqFSM" allowfullscreen></iframe>
            </div>
            <h3>What is Web Accessibility?</h3>
            <p>Making websites usable for everyone, including people with disabilities.</p>
            <h3>Key Principles</h3>
            <ul>
                <li>Use semantic HTML tags</li>
                <li>Add alt text to images</li>
                <li>Ensure keyboard navigation</li>
                <li>Provide sufficient color contrast</li>
                <li>Use ARIA labels when needed</li>
            </ul>
            <h3>Example</h3>
            <pre>&lt;img src="logo.png" alt="Company Logo"&gt;
&lt;button aria-label="Close menu"&gt;X&lt;/button&gt;</pre>
        `
    }
};

// Quiz data
const quizData = {
    html: [
        {
            question: 'What does HTML stand for?',
            options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
            correct: 0
        },
        {
            question: 'Which tag is used for the largest heading?',
            options: ['&lt;h6&gt;', '&lt;heading&gt;', '&lt;h1&gt;', '&lt;head&gt;'],
            correct: 2
        },
        {
            question: 'Which tag is used to create a hyperlink?',
            options: ['&lt;link&gt;', '&lt;a&gt;', '&lt;href&gt;', '&lt;hyperlink&gt;'],
            correct: 1
        },
        {
            question: 'What is the correct HTML for adding a background color?',
            options: ['&lt;body bg="yellow"&gt;', '&lt;background&gt;yellow&lt;/background&gt;', '&lt;body style="background-color:yellow;"&gt;', '&lt;body color="yellow"&gt;'],
            correct: 2
        },
        {
            question: 'Which HTML tag is used to define an internal style sheet?',
            options: ['&lt;style&gt;', '&lt;css&gt;', '&lt;script&gt;', '&lt;styles&gt;'],
            correct: 0
        }
    ],
    css: [
        {
            question: 'What does CSS stand for?',
            options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
            correct: 1
        },
        {
            question: 'Which property is used to change the background color?',
            options: ['color', 'bgcolor', 'background-color', 'bg-color'],
            correct: 2
        },
        {
            question: 'How do you select an element with id "demo"?',
            options: ['.demo', '#demo', 'demo', '*demo'],
            correct: 1
        },
        {
            question: 'Which property is used to change the text color?',
            options: ['text-color', 'font-color', 'color', 'text-style'],
            correct: 2
        },
        {
            question: 'How do you make text bold in CSS?',
            options: ['font-weight: bold;', 'text-style: bold;', 'font: bold;', 'text-weight: bold;'],
            correct: 0
        }
    ],
    javascript: [
        {
            question: 'Inside which HTML element do we put JavaScript?',
            options: ['&lt;js&gt;', '&lt;script&gt;', '&lt;javascript&gt;', '&lt;scripting&gt;'],
            correct: 1
        },
        {
            question: 'How do you declare a variable in JavaScript?',
            options: ['variable name;', 'v name;', 'let name;', 'var: name;'],
            correct: 2
        },
        {
            question: 'Which operator is used to assign a value?',
            options: ['*', '=', '-', 'x'],
            correct: 1
        },
        {
            question: 'How do you write "Hello World" in an alert box?',
            options: ['msg("Hello World");', 'alert("Hello World");', 'msgBox("Hello World");', 'alertBox("Hello World");'],
            correct: 1
        },
        {
            question: 'How do you create a function in JavaScript?',
            options: ['function myFunction()', 'function:myFunction()', 'function = myFunction()', 'create myFunction()'],
            correct: 0
        }
    ]
};

// State management
let currentCourse = '';
let currentQuiz = '';
let currentQuestion = 0;
let userAnswers = [];
let progress = JSON.parse(localStorage.getItem('progress')) || {
    completedCourses: [],
    quizScores: {},
    badges: []
};

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.getAttribute('href').substring(1);
        showSection(target);
    });
});

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
    
    if (sectionId === 'progress') {
        updateProgress();
    }
}

// Course functions
function openCourse(courseId) {
    currentCourse = courseId;
    const course = courseContent[courseId];
    document.getElementById('course-content').innerHTML = course.content;
    document.getElementById('course-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('course-modal').classList.remove('active');
}

function completeCourse() {
    if (!progress.completedCourses.includes(currentCourse)) {
        progress.completedCourses.push(currentCourse);
        saveProgress();
        checkBadges();
        document.querySelector(`[data-course="${currentCourse}"]`).classList.add('completed');
        alert('Course completed! 🎉');
    }
    closeModal();
}

// Quiz functions
function startQuiz(quizId) {
    currentQuiz = quizId;
    currentQuestion = 0;
    userAnswers = [];
    document.querySelector('.quiz-selection').style.display = 'none';
    document.getElementById('quiz-container').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const quiz = quizData[currentQuiz];
    const q = quiz[currentQuestion];
    
    let html = `
        <h3>Question ${currentQuestion + 1} of ${quiz.length}</h3>
        <div class="question">
            <p><strong>${q.question}</strong></p>
            <div class="options">
                ${q.options.map((opt, i) => `
                    <div class="option" onclick="selectAnswer(${i})">${opt}</div>
                `).join('')}
            </div>
        </div>
        <button class="btn-primary" onclick="nextQuestion()" style="margin-top: 1rem;">Next</button>
    `;
    
    document.getElementById('quiz-container').innerHTML = html;
}

function selectAnswer(index) {
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    document.querySelectorAll('.option')[index].classList.add('selected');
    userAnswers[currentQuestion] = index;
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        alert('Please select an answer');
        return;
    }
    
    currentQuestion++;
    
    if (currentQuestion < quizData[currentQuiz].length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const quiz = quizData[currentQuiz];
    let correct = 0;
    
    quiz.forEach((q, i) => {
        if (userAnswers[i] === q.correct) correct++;
    });
    
    const score = Math.round((correct / quiz.length) * 100);
    progress.quizScores[currentQuiz] = score;
    saveProgress();
    checkBadges();
    
    document.getElementById('quiz-container').innerHTML = `
        <h3>Quiz Complete!</h3>
        <p style="font-size: 2rem; text-align: center; margin: 2rem 0;">
            Score: ${score}%
        </p>
        <p style="text-align: center;">You got ${correct} out of ${quiz.length} questions correct!</p>
        <button class="btn-primary" onclick="resetQuiz()" style="display: block; margin: 2rem auto;">Back to Quizzes</button>
    `;
}

function resetQuiz() {
    document.querySelector('.quiz-selection').style.display = 'grid';
    document.getElementById('quiz-container').classList.add('hidden');
}

// Progress tracking
function updateProgress() {
    document.getElementById('completed-courses').textContent = progress.completedCourses.length;
    document.getElementById('quizzes-taken').textContent = Object.keys(progress.quizScores).length;
    
    const scores = Object.values(progress.quizScores);
    const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    document.getElementById('avg-score').textContent = avgScore + '%';
    
    displayBadges();
}

function displayBadges() {
    const badges = [
        { id: 'first-course', icon: 'fa-book', name: 'First Course', condition: () => progress.completedCourses.length >= 1 },
        { id: 'all-courses', icon: 'fa-graduation-cap', name: 'Course Master', condition: () => progress.completedCourses.length >= 5 },
        { id: 'first-quiz', icon: 'fa-check', name: 'Quiz Taker', condition: () => Object.keys(progress.quizScores).length >= 1 },
        { id: 'perfect-score', icon: 'fa-star', name: 'Perfect Score', condition: () => Object.values(progress.quizScores).some(s => s === 100) },
        { id: 'all-quizzes', icon: 'fa-trophy', name: 'Quiz Master', condition: () => Object.keys(progress.quizScores).length >= 3 }
    ];
    
    const container = document.getElementById('badges-container');
    container.innerHTML = badges.map(badge => {
        const earned = badge.condition();
        return `
            <div class="badge ${earned ? 'earned' : ''}">
                <i class="fas ${badge.icon}"></i>
                <p>${badge.name}</p>
            </div>
        `;
    }).join('');
}

function checkBadges() {
    const newBadges = [];
    
    if (progress.completedCourses.length === 1 && !progress.badges.includes('first-course')) {
        newBadges.push('First Course Complete!');
        progress.badges.push('first-course');
    }
    
    if (progress.completedCourses.length === 5 && !progress.badges.includes('all-courses')) {
        newBadges.push('All Courses Complete!');
        progress.badges.push('all-courses');
    }
    
    if (Object.keys(progress.quizScores).length === 1 && !progress.badges.includes('first-quiz')) {
        newBadges.push('First Quiz Complete!');
        progress.badges.push('first-quiz');
    }
    
    if (newBadges.length > 0) {
        alert('🏆 New Badge Earned: ' + newBadges.join(', '));
    }
    
    saveProgress();
}

function saveProgress() {
    localStorage.setItem('progress', JSON.stringify(progress));
}

// Initialize
window.onload = () => {
    progress.completedCourses.forEach(courseId => {
        const card = document.querySelector(`[data-course="${courseId}"]`);
        if (card) card.classList.add('completed');
    });
};
