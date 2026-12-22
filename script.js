const display = document.querySelector('#display');
const buttons = document.querySelectorAll('.button');

let currentExpression = '';

function calculateExpression(expr) {
  const formattedExpr = expr
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-');

  return String(eval(formattedExpr));
}

function handleButton(event) {
  const value = event.target.textContent.trim();

  if (value === 'AC') {
    currentExpression = '';
    display.textContent = '0';
  } else if (value === '=') {
    if (currentExpression.includes('%')) {
      const numbers = currentExpression.split('%');
      const res = (numbers[0] / 100) * numbers[1];
      currentExpression = String(res);
    } else {
      currentExpression = calculateExpression(currentExpression);
    }
    display.textContent = currentExpression;
  } else if (value === '+/-') {
    const evaluated = Number(calculateExpression(currentExpression));
    currentExpression = String(-evaluated);
    display.textContent = currentExpression;
  } else if (value === '%') {
    const evaluated = calculateExpression(currentExpression);
    currentExpression = evaluated + '%';
    display.textContent = currentExpression;
  } else {
    currentExpression += value;
    display.textContent = currentExpression;
  }
}

buttons.forEach(button => {
  button.addEventListener('click', handleButton);
});