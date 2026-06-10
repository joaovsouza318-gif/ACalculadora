const display = document.getElementById('display');
const keys = document.querySelector('.keys');
let current = '';

function updateDisplay(){
  display.textContent = current || '0';
}

function safeEval(expr){
  const sanitized = String(expr).replace(/×/g,'*').replace(/÷/g,'/');
  if(!/^[0-9+\-*/(). %]+$/.test(sanitized)) throw new Error('Invalid characters');
  // eslint-disable-next-line no-new-func
  return Function(`"use strict";return (${sanitized})`)();
}

keys.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.dataset.action;

  if(!action){
    // digit or dot
    const val = btn.textContent;
    current = (current === '0' && val !== '.') ? val : current + val;
    updateDisplay();
    return;
  }

  if(action === 'clear'){
    current = '';
    updateDisplay();
    return;
  }

  if(action === 'delete'){
    current = current.slice(0,-1);
    updateDisplay();
    return;
  }

  if(action === 'percent'){
    try{ current = String(safeEval(current + ' / 100')); }catch(e){ current = 'Error'; }
    updateDisplay();
    return;
  }

  if(action === 'equals'){
    try{ current = String(safeEval(current)); }catch(e){ current = 'Error'; }
    updateDisplay();
    return;
  }

  if(action === 'operator'){
    const op = btn.textContent;
    // avoid duplicate operators
    if(current === '' && (op === '+' || op === '-' )){ current = op; updateDisplay(); return; }
    if(/[+\-*/]$/.test(current)) current = current.slice(0,-1) + op;
    else current = current + op;
    updateDisplay();
    return;
  }
});

updateDisplay();
