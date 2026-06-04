"use strict";
let state = {
    expression: '',
    display: '',
    hasError: false,
    justCalculated: false,
};

function pressNumber(num) {
    if (state.justCalculated) {
        state.expression = '';
        state.display = '';
        state.justCalculated = false;
    }
    state.expression += num;
    state.display += num;
    updateScreen(state.display);
}

function pressOperator(op) {
    if (op === '.') {
        if (state.display.includes('.')) return;
        if (state.display === '') {
            state.expression += '0';
            state.display = '0';
        }
        state.expression += '.';
        state.display += '.';
        updateScreen(state.display);
        return;
    }
    if (state.expression === '') return;
    let prevDisplay = state.display;
    state.expression += op;
    state.display = '';
    state.justCalculated = false;
    if (op === '**') updateScreen(prevDisplay + '^');
    else updateScreen(op);
}

function pressFunction(fn) {
    let num = parseFloat(state.display);
    if (isNaN(num)) return;
    let result;
    if (fn === 'sin')  result = Math.sin(num * Math.PI / 180);
    if (fn === 'cos')  result = Math.cos(num * Math.PI / 180);
    if (fn === 'tan')  result = Math.tan(num * Math.PI / 180);
    if (fn === 'log')  result = Math.log10(num);
    if (fn === 'ln')   result = Math.log(num);
    if (fn === 'sq')   result = num * num;
    if (fn === 'sqrt') result = Math.sqrt(num);
    if (!isFinite(result) || isNaN(result)) {
        state.expression = '';
        state.display = '';
        state.hasError = true;
        updateScreen('Error');
        return;
    }
    result = parseFloat(result.toPrecision(10));
    state.expression = String(result);
    state.display = String(result);
    state.justCalculated = true;
    updateScreen(state.display);
}

function pressConstant(val) {
    if (state.justCalculated) {
        state.expression = '';
        state.display = '';
        state.justCalculated = false;
    }
    let strVal = String(val);
    state.expression += strVal;
    state.display = strVal;
    updateScreen(state.display);
}

function backspace() {
    if (state.justCalculated || state.display.length === 0) return;
    state.display = state.display.slice(0, -1);
    state.expression = state.expression.slice(0, -1);
    updateScreen(state.display);
}

function calculate() {
    try {
        let result = eval(state.expression);
        state.expression = String(result);
        state.display = String(result);
        state.hasError = false;
        state.justCalculated = true;
        updateScreen(state.display);
    } catch (e) {
        state.expression = '';
        state.display = '';
        state.hasError = true;
        updateScreen('Error');
    }
}

function clearCalc() {
    state.expression = '';
    state.display = '';
    state.hasError = false;
    state.justCalculated = false;
    updateScreen('');
}

function updateScreen(text) {
    let screen = document.getElementById('myScreen');
    screen.removeAttribute('disabled');
    screen.value = text;
    screen.setAttribute('disabled', true);
    if (text.length > 12) {
        screen.style.fontSize = '24px';
    } else if (text.length > 8) {
        screen.style.fontSize = '32px';
    } else {
        screen.style.fontSize = '44px';
    }
}
