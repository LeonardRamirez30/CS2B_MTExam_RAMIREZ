function addToCart(product) {
  alert(product + " added to cart!");
}

// Example form submission handler
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Form submitted successfully!");
    });
  }
});
