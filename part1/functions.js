function makeTea(typeoftea){
    return `Making ${typeoftea}`   
}
let teaorder=makeTea("green tea")
// console.log(teaorder);

function ordertea(teatype){
    function confirmorder(){
        return `order confirmed for chai`;
    }
    return confirmorder()
}

let orderconfirmation = ordertea("chai")
// console.log(orderconfirmation);

//arrow functions
const calculateTotal = (price , quantity) => {
    return price * quantity
}
let totalcost = calculateTotal(499, 110)
// console.log(totalcost);

//higher order functions 
function maketea(typeoftea) {
     return `maketea: ${typeoftea}`
}
function processteaorder(teafunction){
    return teafunction('earl grey')
}

let order = processteaorder(maketea)
// console.log(order);

function createteamaker(){
    return function(teatype){
        return `making ${teatype}`
    }
}
 let teamaker=createteamaker();
 console.log(teamaker("green tea"));
 
