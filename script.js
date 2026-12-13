const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

function search(event) {
  event.preventDefault();

  const query = input.value.trim();
  if (!query) return;

  window.location.href = `https://google.com/search?q=${encodeURIComponent(query)}`;
}

form.addEventListener("submit", search);

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", search);
});
