Problem2.js
function maximumNumber() {
    let num1 = parseInt(document.getElementById('num1').value);
    let num2 = parseInt(document.getElementById('num2').value);
    let num3 = parseInt(document.getElementById('num3').value);
    let num4 = parseInt(document.getElementById('num4').value);
    let num5 = parseInt(document.getElementById('num5').value);

    let numbers = [num1, num2, num3, num4, num5];

    let maxNum = numbers.reduce((max, current) => {
        return current > max ? current : max;
    });

    alert(`The largest of all 5 digit is: ${maxNum}`);

}