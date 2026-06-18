const text =
"Mahasiswa Informatika ";

const typing = document.getElementById("typing");

let i = 0;

function typeEffect() {

    if (i < text.length) {

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeEffect, 70);

    }

}

window.onload = typeEffect;