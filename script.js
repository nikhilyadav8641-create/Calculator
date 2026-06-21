let answer;
let res=(a,b,operator)=>{
    if(operator=='+')
        answer=a+b;
    else if(operator=='-')
    {
        answer=a-b;
    }
    else if(operator=='*')
    {
        answer=a*b;
    }
    else if(operator=='÷')
    {
        if(b!=0)
            answer=a/b;
        else
            answer="Cannot divide by zero";
    }
}


let operation=document.querySelector(".operations")
let result=document.querySelector(".result")
let btns=document.querySelectorAll("button")

let expression=""

btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        let value = btn.innerText

        if(value=="CLEAR")
        {
            expression=""
            operation.innerText=""
            result.innerText=""
        }
        else if(value=="DELETE")
        {
            expression=expression.slice(0,-1)
            operation.innerText=expression
        }
else if(value=="=")
{
    try {

        let operators = ["+", "-", "*", "÷"];

        let lastChar = expression[expression.length - 1];

        if(expression === ""){
            result.innerText = "Enter Expression";
            return;
        }

        if(operators.includes(lastChar)){
            result.innerText = "Invalid Expression";
            return;
        }

        let tokens = [];
        let num = "";

        for(let ch of expression){

            if(operators.includes(ch)){

                tokens.push(num);
                tokens.push(ch);
                num = "";

            }else{

                num += ch;

            }
        }

        tokens.push(num);

        let i = 0;

        while(i < tokens.length){

            if(tokens[i] === "*" || tokens[i] === "÷"){

                let a = Number(tokens[i-1]);
                let b = Number(tokens[i+1]);

                let val;

                if(tokens[i] === "*")
                    val = a * b;
                else
                    val = a / b;

                tokens.splice(i-1,3,val.toString());

                i = 0;

            }else{
                i++;
            }
        }
        let answer = Number(tokens[0]);

        i = 1;

        while(i < tokens.length){

            let operator = tokens[i];
            let number = Number(tokens[i+1]);

            if(operator === "+")
                answer += number;

            else if(operator === "-")
                answer -= number;

            i += 2;
        }

        operation.innerText = expression + "=";
        result.innerText = answer;

        expression = answer.toString();

    }
    catch{
        result.innerText = "Error";
    }
}
else {
    expression += value;
    operation.innerText = expression;
}
    })
})