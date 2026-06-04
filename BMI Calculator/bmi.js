let weight= document.getElementById("weight");
let height= document.getElementById("height");
let btn= document.getElementById("btn");
let result= document.getElementById("result");

btn.addEventListener("click",function(){
    let w = Number(weight.value);
    let h = Number(height.value);
     let bmi= w/(h*h);
     result.innerText= "your BMI is:"+ bmi.toFixed(2);






});



