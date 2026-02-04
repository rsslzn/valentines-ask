
const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const letter = document.getElementById("letter");
const catPeek = document.querySelector(".cat-peek");

const title = document.getElementById("letter-text");
const buttons = document.getElementById("buttons");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const lastText = document.getElementById("last-text");

envelopeContainer.addEventListener("click", () => {
    envelopeContainer.style.display = "none";
    letterContainer.classList.add("show");
    letter.classList.add("open");
});

yesBtn.addEventListener("click", () => {
    title.textContent = "YAY!";
    buttons.classList.add("hidden");
    lastText.style.display = "block";
    cat.style.display = "block";
    console.log("yes")
});

noBtn.addEventListener("click", () => {
    noBtn.style.position = "fixed";
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});