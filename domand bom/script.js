//example 1

document
.getElementById("changeTextButton")
.addEventListener("click",function(){
    let paragraph= document.getElementById("myParagraph")
    paragraph.textContent = "the paragraph is changed "
})


//example 2
document
.getElementById("highlightFirstCity")
.addEventListener("click",function(){
    let citiesList=document.getElementById("citiesList")
    console.log(citiesList.firstElementChild.classList.add("highlight"));
})

//example 3
document
.getElementById("changeOrder")
.addEventListener("click",function(){
    let coffeeType=document.getElementById("coffeeType")
    coffeeType.textContent="espresso";
})


//example 4 creating a new element
document
.getElementById("addNewItem")
.addEventListener("click",function(){
    let newItem = document.createElement("li");
    newItem.textContent="Eggs"
    document.getElementById("shoppingList").appendChild(newItem)
})


//example 5 removing the dom element
document
.getElementById("removeLastTask")
.addEventListener("click",function(){
    let removeItem=document.getElementById("taskList");
    removeItem.lastElementChild.remove();
})

document
.getElementById("clickMeButton")
.addEventListener("mouseover",function(){
    alert("chaicode")
})

document.getElementById("teaList").addEventListener("click",function(event){
    if (event.target && event.target.matches('.teaItem')){
        alert("you selected: " + event.target.textContent)
    }
    
})

document.getElementById("feedbackForm").addEventListener("submit",function(event){
    event.preventDefault()
    let feedback = document.getElementById("feedbackInput").value;
    console.log(feedback);
    document.getElementById("feedbackDisplay").textContent=`Feedback is: ${feedback}`;
})
document.querySelector('label[for="feedbackInput"]').addEventListener("click",function(){
    alert("hello")
});

//example 9 
document.addEventListener("DOMContentLoaded",function(){
    document.getElementById("domStatus").textContent="DOM FULLY LOADED";
});

//EXAMPLE10
document.getElementById("toggleHighlight").addEventListener("click",function(){
    let descriptionText = document.getElementById("descriptionText")
    descriptionText.classList.toggle("highlight")
});