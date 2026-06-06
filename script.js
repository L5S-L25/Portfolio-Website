const text = "student in cyber security";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += Text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);

    }
}
window.onload = typeWriter;