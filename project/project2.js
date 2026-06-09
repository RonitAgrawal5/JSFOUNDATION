let form = document.querySelector("form");
//if we take height and weight outside the function then we will store empty values.
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector("#results");

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = "please give a valid height";
  }
   else if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = "please give a valid weight";
  }
  else{
    const bmi = (weight / ((height*height)/10000)).toFixed(2)
    //show the result
    results.innerHTML = `${bmi}`
  }
});
