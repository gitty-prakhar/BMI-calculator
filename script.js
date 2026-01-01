let h = document.getElementById("height");
let w = document.getElementById("weight");
let r = document.getElementById("result");

let btn = document.getElementById("button");

btn.addEventListener("click",()=>{
    console.log(h);
    if(h.value=="" || w.value==""){
        r.innerText="Enter Both Values";
        return;
    }

    let ans = (w.value)/((h.value/100)*(h.value/100));
    let status = "";
    let color = "";

    if (ans < 18.5) {
        status = "Underweight";
        color = "#f39c12";
    }
    else if (ans < 25) {
        status = "Normal";
        color = "#27ae60";
    }
    else if (ans < 30) {
        status = "Overweight";
        color = "#e67e22";
    }
    else {
        status = "Obese";
        color = "#c0392b";
    }

    r.style.color = color;
    r.innerHTML = `Your BMI is <b>${ans.toFixed(2)}</b> (${status})`;
})
