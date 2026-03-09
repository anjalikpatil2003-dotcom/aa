const buttons = document.querySelectorAll('button');

buttons.forEach(button=>{
button.addEventListener('click',()=>{
alert(`you clicked: ${button.textContent}`);
});
});

function openForm(){
alert("तुम्ही button वर click केलं आहे");
window.open("form.html","_blank");
}

document.getElementById("takrar").addEventListener("click", function(){
    window.open("takrar.html");
});

document.getElementById("magni").addEventListener("click", function(){
    window.open("magni.html");
});

document.getElementById("parishad").addEventListener("click", function(){
    window.open("parishad.html");
});

document.getElementById("sampark").addEventListener("click", function(){
    window.open("sampark.html");
});


function submitForm(){

document.getElementById("msg").innerHTML = "Form Submitted Successfully ✅";

return false;

}

