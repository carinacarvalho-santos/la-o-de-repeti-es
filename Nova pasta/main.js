alert ("bem vindos ao jogo de advinhação")
alert ("adivinhe o número de 1 até 10, você tem 3 tentativas")

let numero_secreto = 6
let tentativas = 3 

    while(tentativas >= 0){
        let numero = Number (prompt("digite um numero"))
        if(numero == numero_secreto){
            alert("você acertou")
            break//encerrado    
        }

    else {
        tentativas = tentativas - 1
        alert("suas tentativas estão acabando")
        
        }

        if(tentativas == 0){
            alert("suas tentativas acabaram")

        }
    
    } 
    


