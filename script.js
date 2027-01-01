
/* ==============================
   ANAGHA — BIRTHDAY WEBSITE
   Interactive Functionality
================================ */

const opening = document.getElementById("opening");
const birthday = document.getElementById("birthday");
const final = document.getElementById("final");

const openButton = document.getElementById("openButton");
const finalButton = document.getElementById("finalButton");


// Switch between website sections
function showSection(current, next) {

    current.classList.remove("active");

    setTimeout(() => {

        current.style.display = "none";

        next.style.display = "flex";

        requestAnimationFrame(() => {
            next.classList.add("active");
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 350);

}


// Opening screen → Birthday message
openButton.addEventListener("click", () => {

    showSection(opening, birthday);

});


// Birthday message → Final wish
finalButton.addEventListener("click", () => {

    showSection(birthday, final);

});


// Prevent accidental double clicks
[openButton, finalButton].forEach(button => {

    button.addEventListener("click", () => {

        button.disabled = true;

        setTimeout(() => {
            button.disabled = false;
        }, 1000);

    });

});
const birthdayMusic = document.getElementById("birthdayMusic");

document.addEventListener("click", function () {
    if (birthdayMusic && birthdayMusic.paused) {
        birthdayMusic.play().catch(error => {
            console.log("Music playback needs user interaction.");
        });
    }
}, { once: true });