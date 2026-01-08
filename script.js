const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

function updateDisplay() {
    const display = document.querySelector('.calculator-screen');
    display.value = calculator.displayValue;
}

updateDisplay();

const keys = document.querySelector('.calculator-keys');

keys.addEventListener('click', (event) => {
    const { target } = event; // Destructuring pour obtenir target

    // Si ce n'est pas un bouton, on quitte
    if (!target.matches('button')) {
        return;
    }

    // Gestion des fonctions scientifiques unaires (sin, cos, etc.) et Pi
    if (target.classList.contains('scientific-btn')) {
        if (target.value === 'pi') {
            inputDigit(String(Math.PI));
            updateDisplay();
            return;
        }
        handleScientificFunction(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('operator')) {
        handleOperator(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('decimal')) {
        inputDecimal(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('all-clear')) {
        resetCalculator();
        updateDisplay();
        return;
    }

    inputDigit(target.value);
    updateDisplay();
});

function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand === true) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        // Si la valeur actuelle est 0, on la remplace, sinon on concatène
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

function inputDecimal(dot) {
    // Empêcher d'ajouter plusieurs points
    if (calculator.waitingForSecondOperand === true) return;
    
    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        return;
    }

    if (firstOperand == null) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const currentValue = firstOperand || 0;
        const result = performCalculation[operator](currentValue, inputValue);

        // Affichage du résultat avec une précision raisonnable pour éviter les bugs de flottants
        calculator.displayValue = String(result);
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
}

function handleScientificFunction(func) {
    const { displayValue } = calculator;
    const currentValue = parseFloat(displayValue);
    let result = 0;

    switch (func) {
        case 'sin': result = Math.sin(currentValue); break;
        case 'cos': result = Math.cos(currentValue); break;
        case 'tan': result = Math.tan(currentValue); break;
        case 'log': result = Math.log10(currentValue); break;
        case 'ln':  result = Math.log(currentValue); break;
        case 'sqrt': result = Math.sqrt(currentValue); break;
        default: return;
    }

    calculator.displayValue = String(parseFloat(result.toFixed(7)));
    calculator.waitingForSecondOperand = true; // Prêt pour un nouveau calcul après le résultat
}

const performCalculation = {
    '/': (firstOperand, secondOperand) => firstOperand / secondOperand,
    '*': (firstOperand, secondOperand) => firstOperand * secondOperand,
    '+': (firstOperand, secondOperand) => firstOperand + secondOperand,
    '-': (firstOperand, secondOperand) => firstOperand - secondOperand,
    '=': (firstOperand, secondOperand) => secondOperand,
    'pow': (firstOperand, secondOperand) => Math.pow(firstOperand, secondOperand)
};

function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
}
