
class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'lotto-numbers');

        const style = document.createElement('style');
        style.textContent = `
            .lotto-numbers {
                display: flex;
                justify-content: center;
                gap: 10px;
            }
            .lotto-number {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: var(--lotto-number-bg, #f0f2f5); /* Fallback for shadow DOM */
                font-size: 20px;
                font-weight: bold;
                color: var(--lotto-number-color, #333); /* Fallback for shadow DOM */
                box-shadow: 0 2px 5px var(--box-shadow-light, rgba(0,0,0,0.1)); /* Fallback */
                transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);

        this.generateNumbers();
    }

    generateNumbers() {
        const wrapper = this.shadowRoot.querySelector('.lotto-numbers');
        wrapper.innerHTML = ''; // Clear previous numbers
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }

        for (const number of [...numbers].sort((a, b) => a - b)) {
            const numberElement = document.createElement('div');
            numberElement.setAttribute('class', 'lotto-number');
            numberElement.textContent = number;
            wrapper.appendChild(numberElement);
        }
    }
}

customElements.define('lotto-generator', LottoGenerator);

document.getElementById('generate-btn').addEventListener('click', () => {
    document.querySelector('lotto-generator').generateNumbers();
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
