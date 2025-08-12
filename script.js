const display = document.getElementById('display');
const toggleThemeBtn = document.querySelector('.toggle-theme');

function appendSymbol(symbol) {
    if (symbol === '+/-') {
        display.textContent = String(eval(display.textContent) * -1);
        return;
    }
    if (display.textContent === '0') display.textContent = '';
    display.textContent += symbol;
}

function clearDisplay() {
    display.textContent = '0';
}

function calculate() {
    try {
        display.textContent = eval(display.textContent.replace('×', '*').replace('÷', '/'));
    } catch {
        display.textContent = 'Erreur';
    }
}

toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleThemeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
