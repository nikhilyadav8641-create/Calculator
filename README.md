# Calculator

# Calculator App

A simple and responsive calculator built using HTML, CSS, and JavaScript.

## Features

- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (÷)
- Decimal number support
- Clear all calculations
- Delete last entered character
- Operator precedence support
  - Multiplication and Division are evaluated before Addition and Subtraction
- Error handling for invalid expressions
- Responsive and clean UI

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)

## Project Structure

```
Calculator/
│
├── index.html
├── style.css
└── script.js
```

## How It Works

1. User clicks buttons to build an expression.
2. The expression is displayed on the calculator screen.
3. When "=" is pressed:
   - The expression is tokenized.
   - Multiplication (*) and Division (÷) are solved first.
   - Addition (+) and Subtraction (-) are solved afterward.
4. The final result is displayed.

## Example Calculations

| Expression | Result |
|------------|---------|
| 8+2 | 10 |
| 9-4 | 5 |
| 6*7 | 42 |
| 20÷5 | 4 |
| 2+3*4 | 14 |
| 20÷5+3 | 7 |

## Screenshots

### Calculator UI

- Modern dark theme
- Interactive button hover effects
- Separate operation and result display

## Future Improvements

- Keyboard support
- Percentage (%)
- Square root (√)
- Power (^)
- Calculation history
- Scientific calculator mode

## Author

Nikhil Yadav

## License

This project is open-source and available for learning and educational purposes.