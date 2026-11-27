const envelope = document.getElementById("envelope");
const desk = document.getElementById("desk");
const letter = document.getElementById("letter");

function openEnvelope() {
  // only run once
  if (envelope.classList.contains("open")) return;

  // 1. flap opens
  envelope.classList.add("open");

  // 2. fade out the envelope screen
  setTimeout(function () {
    desk.classList.add("fade");
  }, 1000);

  // 3. show the letter
  setTimeout(function () {
    desk.style.display = "none";
    letter.hidden = false;
    window.scrollTo(0, 0);
  }, 1600);
}

envelope.addEventListener("click", openEnvelope);

// so it also works with the keyboard
envelope.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});

// if a photo is missing, hide the broken image icon
// (you'll just see the blue stripes instead)
document.querySelectorAll(".photo img").forEach(function (img) {
  img.addEventListener("error", function () {
    img.style.visibility = "hidden";
  });
});