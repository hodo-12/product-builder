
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
                background-color: #f0f2f5;
                font-size: 20px;
                font-weight: bold;
                color: #333;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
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
