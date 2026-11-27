const text = document.querySelector("#text");
const count = document.querySelector("#count");

function updateCount() {
  count.textContent = Array.from(text.value).length;
}

text.addEventListener("input", updateCount);
updateCount();
