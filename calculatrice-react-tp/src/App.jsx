import './App.css'

function App() {
    const calculate = () => {
        const num1 = parseFloat(document.getElementById('number1').value);
        const num2 = parseFloat(document.getElementById('number2').value);
        const operation = document.getElementById('operation').value;

        let result;
        let operationSymbol;

        if (isNaN(num1) || isNaN(num2)) {
            result = 'Veuillez entrer deux nombres valides';
            operationSymbol = '';
        } else {
            switch (operation) {
                case 'add':
                    result = num1 + num2;
                    operationSymbol = '+';
                    break;
                case 'subtract':
                    result = num1 - num2;
                    operationSymbol = '-';
                    break;
                case 'multiply':
                    result = num1 * num2;
                    operationSymbol = '*';
                    break;
                case 'divide':
                    operationSymbol = '/';
                    if (num2 === 0) {
                        result = 'Division par zéro impossible';
                    } else {
                        result = num1 / num2;
                    }
                    break;
                case 'power':
                    result = num1 ** num2;
                    operationSymbol = '^';
                    break;
                case 'sqrt':
                    operationSymbol = '√';
                    if (num1 < 0) {
                        result = 'Racine carrée impossible pour un nombre négatif';
                    } else {
                        result = Math.sqrt(num1);
                    }
                    break;
                case 'percentage':
                    result = (num1 * num2) / 100;
                    operationSymbol = '%';
                    break;
                default:
                    result = 'Invalid operation';
                    operationSymbol = '';
            }
        }

        document.getElementById('result').textContent = `Result: ${result}`;

        if (!isNaN(num1) && !isNaN(num2)) {
            const history = document.getElementById('history');
            const historyItem = document.createElement('p');

            if (operation === 'sqrt') {
                historyItem.textContent = `√${num1} = ${result}`;
            } else if (operation === 'percentage') {
                historyItem.textContent = `${num1}% de ${num2} = ${result}`;
            } else {
                historyItem.textContent = `${num1} ${operationSymbol} ${num2} = ${result}`;
            }

            history.appendChild(historyItem);
        }
    };

    return (
        <div id="calculator" style={{ margin: "50px", textAlign: "center" }}>
            <input type="number" id="number1" placeholder="Enter number" />
            <input type="number" id="number2" placeholder="Enter number" />

            <select id="operation">
                <option value="add">Add</option>
                <option value="subtract">Subtract</option>
                <option value="multiply">Multiply</option>
                <option value="divide">Divide</option>
                <option value="power">Power</option>
                <option value="sqrt">Square root</option>
                <option value="percentage">Percentage</option>
            </select>

            <button onClick={calculate}>Calculate</button>

            <div id="result"></div>

            <h3>Historique</h3>
            <div id="history"></div>
        </div>
    );
}

export default App;