/*-------------------------------- Constants --------------------------------*/

const currentDisplay = []
const equation = []

/*-------------------------------- Variables --------------------------------*/

let result = 0
let currentOperator = ''

/*------------------------ Cached Element References ------------------------*/

const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display')


/*-------------------------------- Functions --------------------------------*/

const addToDisplay = (num) => {
    currentDisplay.push(num)
    display.textContent = currentDisplay.join('')
}

const addToEquation = () => {

    equation.push(currentDisplay.join(''))

        
    if (equation.length > 2) {
        while (equation.length > 2) {
            equation.shift()
        }
    } 
    

    
}

const equals = (operator) => {
    if (operator === '+') {
        result = Number.parseInt(equation[0]) + Number.parseInt(equation[1])
        
    } else if (operator === '-') {
        result = Number.parseInt(equation[0]) - Number.parseInt(equation[1])
        
    } else if (operator === '*') {
        result = Number.parseInt(equation[0]) * Number.parseInt(equation[1])
        
    } else if (operator === '/') {
        result = Number.parseInt(equation[0]) / Number.parseInt(equation[1])
        
    }
    
    // console.log(result)
    // console.log('the numbers in the equation are', equation)
    display.innerText = result
}

const emptyDisplay = () => {
    while (currentDisplay.length > 0) {
        currentDisplay.pop()
    }
}

const clear = () => {

    while (equation.length > 0) {
        equation.pop()
    }

    currentOperator = ''
    result = 0
}

/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    // console.log(event.target.innerText);

    // Future logic to capture the button's value would go here...

    // clicking a number will display and we can start a new equation after selecting a number when we click the equal sign
    if (event.target.classList.contains('number')) {
        addToDisplay(event.target.innerText)
        console.log(currentDisplay)

        if (currentOperator === '=') {
            clear()
        }
    }

    // Clicking an operator adds the number to the equation and clears the display so we can push another number to the equation
    // Also clicking an operator when the equation is full, it will calculate the equation
    if (event.target.classList.contains('operator')){
        

        if (currentDisplay.length === 0) {
            emptyDisplay()
        } else {
            addToEquation()
            
            if (!(currentOperator === '=' || currentOperator === '') && (equation.length === 2)) {
                // console.log(currentOperator)
                // console.log('the numbers in the equation are', equation) 
                equals(currentOperator)
                equation.push(result)
            }
                
            emptyDisplay()

        }
        
        currentOperator = event.target.innerText

        // this makes the 'C' operator button clear everything.
        if (event.target.innerText === 'C') {
            clear()
            emptyDisplay()
            display.textContent = '0'

        }
        // console.log(currentDisplay)
        // console.log(result)  
    }

    // equals button calculates the solution and prints the result
    if (event.target.classList.contains('equals')) {
        
        addToEquation()    
        // console.log(result)
        // console.log(equation)
        // console.log(currentOperator)    
        equals(currentOperator)
        emptyDisplay()
        currentOperator = '='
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
