let currentInput = "";
let historyArray = [];

const display = document.getElementById("display");

function append(value){

    if(display.innerText === "0"){
        currentInput = "";
    }

    currentInput += value;
    display.innerText = currentInput;
}

function clearDisplay(){

    currentInput = "";
    display.innerText = "0";
}

function deleteLast(){

    currentInput = currentInput.slice(0,-1);

    if(currentInput === ""){
        display.innerText = "0";
    }else{
        display.innerText = currentInput;
    }
}

function calculate(){

    try{

        let result = eval(currentInput);

        let operation = {
            expression: currentInput,
            result: result
        };

        historyArray.push(operation);

        updateHistory();

        display.innerText = result;
        currentInput = result.toString();

    }

    catch{

        display.innerText = "Error";
        currentInput = "";
    }
}

function updateHistory(){

    const history = document.getElementById("history");

    history.innerHTML = "";

    historyArray.slice().reverse().forEach(item => {

        let li = document.createElement("li");

        li.textContent =
        `${item.expression} = ${item.result}`;

        history.appendChild(li);

    });
}

document.addEventListener("keydown", function(event){

    const key = event.key;

    if("0123456789+-*/.%".includes(key)){
        append(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }

});