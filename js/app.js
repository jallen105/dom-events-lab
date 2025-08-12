/*-------------------------------- Constants --------------------------------*/

const currentDisplay = []
const equation = []

/*-------------------------------- Variables --------------------------------*/

let result = 0

/*------------------------ Cached Element References ------------------------*/

const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display')


/*-------------------------------- Functions --------------------------------*/

const addToDisplay = (num) => {
    currentDisplay.push(num)
    display.textContent = currentDisplay.join('')
}

const add = (num1, num2) => {
    return num1 + num2
}

const subtract = (num1, num2) => {
    return num1 - num2
}

const multiply = (num1, num2) => {
    return num1 * num2
}

const divide = (num1, num2) => {
    return num1 / num2
}

const clear = () => {
    while (currentDisplay.length > 0) {
        currentDisplay.pop()
    }

    result = 0
}

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    console.log(event.target.innerText);
    // Future logic to capture the button's value would go here...

    if (event.target.classList.contains('number')) {
        addToDisplay(event.target.innerText)
    }

    if (event.target.classList.contains('operator'))

    if (event.target.innerText === 'C') {
        clear()
        display.textContent = ''
    }

  });
});

// calculator.addEventListener('click', (event) => {
//   // This log is for testing purposes to verify we're getting the correct value
//   // You have to click a button to see this log
//   console.log(event.target.innerText);

//   // Example
//   if (event.target.classList.contains('number')) {
//     // Do something with a number
//   }

//   // Example
//   if (event.target.innerText === '*') {
//     // Do something with this operator
//   }
// });
