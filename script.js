const input = document.querySelector(".something");
const increase = document.querySelector(".increase")
const reset = document.querySelector(".reset");
const decrease = document.querySelector(".decrease");
function Checkcolor(){
    if(Number(input.value) > 0){
        input.style.color = "green";
    }
    else if(Number(input.value) < 0){
        input.style.color = "red";
    }
    else {
        input.style.color = "black";
    }
}
increase.addEventListener("click", function() {
    input.value = Number(input.value) + 1;
    Checkcolor()
});
reset.addEventListener("click", function(){
    input.value = 0;
    Checkcolor()
});
decrease.addEventListener("click", function(){
    input.value = Number(input.value) - 1;
    Checkcolor()
})