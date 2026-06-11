const soma = document.querySelector("#soma");
const subtracao = document.querySelector("#subtracao");
const multiplicacao = document.querySelector("#multiplicacao");
const divisao = document.querySelector("#divisao");
const limpar = document.querySelector("#limpar")
let number1 = document.querySelector("#number1");
let number2 = document.querySelector("#number2");
let resultado = document.querySelector("#resultado");

function add(number1,number2){
    return number1 + number2;
}

function subtract(number1,number2){
    if(number2>number1){
        return number2 - number1;
    }
    return number1 - number2;
}

function multiply(number1,number2){
    return number1*number2;
}

function divide(number1, number2){
    if(number2>0){
        return number1/number2;
    }
}

function operate(operator, number1,number2){
    switch(operator){
        case '+':
            return add(number1,number2);
         break;
        case '-':
            return subtract(number1,number2);
         break;
        case '*':
            return multiply(number1,number2);
         break;
        case '/':
            return divide(number1,number2);
         break;      
    }
}    
soma.addEventListener("click", ()=>{
    resultado.value = operate(soma.value,Number(number1.value),Number(number2.value));
})
subtracao.addEventListener("click", ()=>{
    resultado.value = operate(subtracao.value,Number(number1.value),Number(number2.value));
})
multiplicacao.addEventListener("click", ()=>{
    resultado.value = operate(multiplicacao.value,Number(number1.value),Number(number2.value));
})
divisao.addEventListener("click", ()=>{
    resultado.value = operate(divisao.value,Number(number1.value),Number(number2.value));
})


limpar.addEventListener("click",()=>{
    number1.value = "";
    number2.value = "";
    resultado.value = "";
})