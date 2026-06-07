let teaFlavours=["green tea", "black tea", "orange tea"]
let firstTea= teaFlavours[0];
console.log(firstTea)

let cities= new Array("london", "tokyo", "paris", "newyork")
const favCity=cities[2];
cities.push("mumbai")
cities.splice(3,0,"berlin")
console.log(cities);

let harcopies=[...cities]
console.log(harcopies);

console.log(cities.concat(harcopies));





