/* let sum = 0;
let i = 1;
while ( i <= 5){
    sum+=i
    i++;
}
console.log(sum);
  
 */

/* let countdown=[];
let j = 5;
while(j>0){
    countdown.push(j)
    j--
}

console.log(countdown); */


/* let teacollection=[];
let tea;

do {
    tea = prompt(`enter your fav tea ,type "stop" to finish`)

    if(tea!=="stop"){
        teacollection.push(tea)
    }
} while (tea !== "stop");

console.log(teacollection); */

/* let multipliednumbers = []
let numbers = [2,4,6]

for (let i = 0; i < numbers.length; i++) {
    multipliednumbers.push(2*numbers[i]);
}

console.log(multipliednumbers );
 */


/* let teas=["green tea", "black tea", "oolong tea", "chai"]
let selectedteas=[];
for(let i = 0 ; i < teas.length ; i++){
    if(teas[i]!="chai"){
        selectedteas.push(teas[i]);
    }
    else{
        break;
    }
}
console.log(selectedteas);
 */

/* let numbers= [1,2,3,4,5]
let smallnumbers=[]

for (const num of numbers) {
    if (num===4){
        break
    }
    smallnumbers.push(num)
}
console.log(smallnumbers); */

/* let citypopulation={
    "london":123,
    "New york": 456,
    "Paris":345,
    "Berlin":678,
}
let citiespopulations={}

for (const city in citypopulation) {
    citiespopulations[city]= citypopulation[city];
}
console.log(citiespopulations);
  */

/* let citypopulation = {
  london: 123,
  "New york": 456,
  Paris: 345,
  Berlin: 678,
};

let largecities={}
for (const city in citypopulation) {
  if(citypopulation[city]<200){
    continue;
  }
  largecities[city]=citypopulation[city]
}

console.log(largecities); */

let teas = ["green tea", "black tea", "oolong tea", "chai"];
let availableteas=[];
teas.forEach(function(tea){
      if(tea==="chai"){
        return;
      }
      availableteas.push(tea)
});

console.log(availableteas);

