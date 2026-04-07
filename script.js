const texts = ["Wordpress Developer", "Web Developer"];
let textIndex = 0;
let i = 0;
let isDeleting = false;

function typing() {
  let currentText = texts[textIndex];
  let displayText = currentText.substring(0, i);

  document.getElementById("text").innerHTML = displayText;

  if (!isDeleting) {
    i++;
    if (i > currentText.length) {
      isDeleting = true;
      setTimeout(typing, 800); // pause after typing
      return;
    }
  } else {
    i--;
    if (i === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length; // 🔁 switch word
    }
  }

  setTimeout(typing, isDeleting ? 30 : 50); // fast speed
}

typing();

// -----------------------Contact Section Integration--------------------//
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {

    event.preventDefault();

    const msg = document.getElementById("success-msg");
    msg.style.display = "block";

    this.reset();

    setTimeout(() => {
      msg.style.display = "none";
    }, 3000);
});