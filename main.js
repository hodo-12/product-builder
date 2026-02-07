
const dinnerMenus = [
    "불고기", "비빔밥", "김치찌개", "된장찌개", "삼겹살",
    "치킨", "피자", "족발", "보쌈", "초밥",
    "파스타", "스테이크", "라면", "떡볶이", "볶음밥",
    "카레", "돈까스", "햄버거", "샌드위치", "샐러드"
];

const menuDisplay = document.getElementById('menu-display');
const generateBtn = document.getElementById('generate-btn');

generateBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * dinnerMenus.length);
    menuDisplay.textContent = dinnerMenus[randomIndex];
});

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Function to set the theme
function setTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Initialize theme based on local storage or system preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
} else {
    setTheme('light');
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        setTheme('light');
    } else {
        setTheme('dark');
    }
});
