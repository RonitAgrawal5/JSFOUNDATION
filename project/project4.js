

let random_number=parseInt(Math.random()*100+1);
const submit = document.querySelector("#submit")
const userinput = document.querySelector("#guessfield")
const guessslot = document.querySelector(".prev")
const remaining = document.querySelector(".Lastresult");
const loworhigh = document.querySelector(".loworhigh");
const startover = document.querySelector(".guesses");

const p = document.createElement('p')

let prevguess = []
let numguess = 1 

let playgame= true

if (playgame){
    submit.addEventListener("click",function(event){
        event.preventDefault()  
        const guess = parseInt(userinput.value)
        console.log(guess);
        validateguess(guess)
    })
}

function validateguess(guess){
    if (isNaN(guess)){
        alert("please enter a valid number")
    } else if (guess < 1 ) {
        alert("please enter number greater than or equal to 1")
    }  else if (guess > 100) {
        alert("please enter number smaller than or equal to 100")
    } else {
        prevguess.push(guess)
        if(numguess === 11){
            displayguess(guess)
            displaymessage(`game over . Random number was ${random_number}`)
            endgame()
        }
        else {
            displayguess(guess)
            checkguess(guess)
        }
    }
}

function checkguess(guess){
    if (guess===random_number){
        displaymessage(`you guessed it right`)
        endgame()
    }
    else if (guess < random_number){
        displaymessage(`number is high`)
    }
    else if (guess > random_number){
        displaymessage(`number is low `)
    }
}

function displayguess(guess){
    userinput.value = ''
    guessslot.innerHTML +=`${guess} `
    numguess++
    remaining.innerHTML = `${11-numguess}`
}

function displaymessage(message){
    loworhigh.innerHTML = `<h2>${message}</h2>`
}

function endgame() {
    userinput.value= ''
    userinput.setAttribute('disabled','')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newgame">start new game</h2>`
    startover.appendChild(p)
    playgame=false
    newgame()
}
function newgame(){
    const newgambutton = document.querySelector('#newgame')
    newgambutton.addEventListener("click",function(e){
        random_number = parseInt(Math.random() * 100 + 1);
        prevguess=[]
        numguess=1
        guessslot.innerHTML=''
        remaining.innerHTML=`${11-numguess}`
        userinput.removeAttribute('disabled')
        startover.removeChild(p)
        playgame = true
    })
}


 