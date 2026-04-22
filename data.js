
const questionBank = [
    {
        subject: "HTML",
        difficulty: "Starter",
        question: "Which tag is best for the main unique content of a page?",
        options: ["<section>", "<main>", "<div>", "<article>"],
        answer: 1,
        explain: "<main> marks the primary content of a document. It helps accessibility and page structure."
    },
    {
        subject: "CSS",
        difficulty: "Style",
        question: "Which CSS layout is most direct for a two-column responsive app shell?",
        options: ["float", "table", "grid", "position absolute"],
        answer: 2,
        explain: "CSS Grid is made for two-dimensional layouts and makes responsive columns easier."
    },
    {
        subject: "JS",
        difficulty: "Logic",
        question: "What does localStorage help this quiz app remember?",
        options: ["Only CSS colors", "Leaderboard scores", "HTML tags automatically", "Browser passwords"],
        answer: 1,
        explain: "localStorage stores small key-value data in the browser, perfect for a simple leaderboard."
    },
    {
        subject: "Web",
        difficulty: "UX",
        question: "Why should a quiz show explanations after answers?",
        options: ["To make learning stick", "To hide the score", "To slow the page only", "To remove interactivity"],
        answer: 0,
        explain: "Explanations turn a quiz from just scoring into learning and revision."
    },
    {
        subject: "CSS",
        difficulty: "Polish",
        question: "Which unit is usually safer for responsive max width?",
        options: ["px only", "min()", "fixed cm", "random value"],
        answer: 1,
        explain: "min() lets the layout choose the smaller value, keeping pages neat on mobile and desktop."
    },
    {
        subject: "JS",
        difficulty: "Logic",
        question: "Which method selects all matching elements as a list-like collection?",
        options: ["querySelectorAll", "getOneElement", "styleAll", "makeArray"],
        answer: 0,
        explain: "querySelectorAll returns all elements matching a CSS selector."
    },
    {
        subject: "HTML",
        difficulty: "Access",
        question: "Which attribute gives a button a screen-reader label when it uses only an icon?",
        options: ["src", "aria-label", "href", "target"],
        answer: 1,
        explain: "aria-label gives assistive technology a readable name for icon-only controls."
    },
    {
        subject: "Web",
        difficulty: "Speed",
        question: "What is the biggest advantage of a single-file hackathon app?",
        options: ["No browser needed", "Easy demo and submit", "It cannot have JavaScript", "It needs a database"],
        answer: 1,
        explain: "A single HTML file is easy to open, share, and judge during a short hackathon."
    },
    {
    subject: "JS",
    difficulty: "Logic",
    question: "Why is debouncing useful in search input fields?",
    options: [
        "It increases API calls",
        "It delays execution to reduce unnecessary calls",
        "It removes event listeners",
        "It blocks user typing"
    ],
    answer: 1,
    explain: "Debouncing waits for user pause before firing an event, reducing unnecessary API calls."
},
{
    subject: "CSS",
    difficulty: "Layout",
    question: "Which property is best for centering content both horizontally and vertically?",
    options: [
        "float",
        "margin: auto",
        "display: flex with justify-content and align-items",
        "position: absolute only"
    ],
    answer: 2,
    explain: "Flexbox allows easy centering using justify-content and align-items."
},
{
    subject: "HTML",
    difficulty: "Access",
    question: "Why should images include alt text?",
    options: [
        "For styling only",
        "To improve loading speed",
        "For accessibility and SEO",
        "To reduce file size"
    ],
    answer: 2,
    explain: "Alt text helps screen readers and improves SEO by describing images."
},
{
    subject: "Web",
    difficulty: "Performance",
    question: "What is lazy loading mainly used for?",
    options: [
        "Loading everything at once",
        "Delaying loading of off-screen content",
        "Blocking JavaScript execution",
        "Reducing CSS usage"
    ],
    answer: 1,
    explain: "Lazy loading loads content only when needed, improving performance and speed."
},
{
    subject: "JS",
    difficulty: "Async",
    question: "What is the main benefit of using async/await?",
    options: [
        "It blocks execution completely",
        "It makes asynchronous code look synchronous and readable",
        "It removes promises",
        "It slows down execution"
    ],
    answer: 1,
    explain: "async/await simplifies handling of asynchronous operations, making code cleaner and easier to read."
}
    
];

 