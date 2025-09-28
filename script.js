function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`button[onclick="showSection('${sectionId}')"]`).classList.add('active');
}

function calculate(operation) {
    const num1 = document.getElementById('num1').value.trim();
    const num2 = document.getElementById('num2').value.trim();
    const base1 = document.getElementById('base1').value;
    const base2 = document.getElementById('base2').value;

    if (!num1 || (operation !== '~' && !num2)) {
        alert('Please enter valid numbers.');
        return;
    }

    let dec1, dec2;
    try {
        dec1 = parseNumber(num1, base1);
        if (operation !== '~') {
            dec2 = parseNumber(num2, base2);
        }
    } catch (e) {
        alert('Invalid number format for the selected base.');
        return;
    }

    let result;
    try {
        switch (operation) {
            case '+': result = dec1 + dec2; break;
            case '-': result = dec1 - dec2; break;
            case '*': result = dec1 * dec2; break;
            case '/':
                if (dec2 === 0) throw new Error('Division by zero');
                result = dec1 / dec2;
                break;
            case '&': result = dec1 & dec2; break;
            case '|': result = dec1 | dec2; break;
            case '^': result = dec1 ^ dec2; break;
            case '~': result = ~dec1; break;
            default: throw new Error('Invalid operation');
        }
    } catch (e) {
        alert(e.message);
        return;
    }

    displayResult(result);
}

function parseNumber(num, base) {
    num = num.toLowerCase();
    if (base === 'dec') {
        const n = parseFloat(num);
        if (isNaN(n)) throw new Error('Invalid decimal number');
        return n;
    } else if (base === 'hex') {
        if (!/^[0-9a-f]+$/i.test(num)) throw new Error('Invalid hexadecimal number');
        return parseInt(num, 16);
    } else if (base === 'oct') {
        if (!/^[0-7]+$/i.test(num)) throw new Error('Invalid octal number');
        return parseInt(num, 8);
    } else if (base === 'bin') {
        if (!/^[01]+$/i.test(num)) throw new Error('Invalid binary number');
        return parseInt(num, 2);
    }
}

function displayResult(result) {
    const decResult = Math.floor(result);
    document.getElementById('dec-result').textContent = decResult;
    document.getElementById('hex-result').textContent = decResult.toString(16).toUpperCase();
    document.getElementById('oct-result').textContent = decResult.toString(8);
    document.getElementById('bin-result').textContent = decResult.toString(2);
}

function convertHexToDec() {
    const hexInput = document.getElementById('hex-input').value.trim();
    if (!hexInput) {
        alert('Please enter a hexadecimal value.');
        return;
    }
    try {
        if (!/^[0-9a-f]+$/i.test(hexInput)) throw new Error('Invalid hexadecimal number');
        const decValue = parseInt(hexInput, 16);
        document.getElementById('hex2dec-result').textContent = decValue;
    } catch (e) {
        alert(e.message);
    }
}

function convertDecToHex() {
    const decInput = document.getElementById('dec-input').value.trim();
    if (!decInput) {
        alert('Please enter a decimal value.');
        return;
    }
    try {
        const decValue = parseFloat(decInput);
        if (isNaN(decValue)) throw new Error('Invalid decimal number');
        document.getElementById('dec2hex-result').textContent = Math.floor(decValue).toString(16).toUpperCase();
    } catch (e) {
        alert(e.message);
    }
}