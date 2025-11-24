const inputBox = document.getElementById('inputBox');
const buttons = document.querySelectorAll('.charBtn');
const equal = document.getElementById('equal');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.value ;
    if (val === "="){
    const answer = eval(inputBox.value);
      inputBox.value = answer; 
    return;
    }
    inputBox.value += val;
  });
});

equal.addEventListener('click', () => {
    const answer = math.evaluate(inputBox.value);
    inputBox.value = answer; 
}
);

const clearBtn = document.querySelector('.c');
clearBtn.addEventListener('click', () => 
    {inputBox.value = ""}
);


