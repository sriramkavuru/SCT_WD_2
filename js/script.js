let display = document.getElementById('result');
let buttons = document.querySelectorAll('.btn');
let equal = document.getElementById('equal');
let clear = document.getElementById('clear');
let input = '';

buttons.forEach(btn => {
  btn.addEventListener('click', e => {
    const val = e.target.dataset.value;
    if (val) {
      input += val;
      display.value = input;
    }
  });
});

equal.addEventListener('click', () => {
  try {
    input = eval(input).toString();
    display.value = input;
  } catch {
    display.value = 'Error';
    input = '';
  }
});

clear.addEventListener('click', () => {
  input = '';
  display.value = '';
});

document.addEventListener('keydown', e => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    input += e.key;
    display.value = input;
  } else if (e.key === 'Enter') {
    try {
      input = eval(input).toString();
      display.value = input;
    } catch {
      display.value = 'Error';
      input = '';
    }
  } else if (e.key === 'Backspace') {
    input = input.slice(0, -1);
    display.value = input;
  } else if (e.key === 'Escape') {
    input = '';
    display.value = '';
  }
});
