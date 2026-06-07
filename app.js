// =========================
//        script.js
// =========================


// BUTTON ALERT

function showMessage() {

    alert("Thanks! for visiting my portfolio!");

}


// TYPING EFFECT

const text = "RUSSELLE MAE DARANG";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 120);
    }
}

window.onload = typeEffect;
