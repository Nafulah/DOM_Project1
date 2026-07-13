// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {
  const plusBtns = document.querySelectorAll(".fa-plus-circle");
  const minusBtns = document.querySelectorAll(".fa-minus-circle");
  const deleteBtns = document.querySelectorAll(".fa-trash-alt");
  const likeBtns = document.querySelectorAll(".fa-heart.btn-heart");
// Calculate Total Price
  function updateTotal() {
    let total = 0;

    const cards = document.querySelectorAll(".card-body");

    cards.forEach((card) => {
      const unitPrice = parseFloat(
        card.querySelector(".unit-price").textContent.replace("$", "")
      );

      const quantity = parseInt(
        card.querySelector(".quantity").textContent
      );

      total += unitPrice * quantity;
    });

    document.querySelector(".total").textContent = total + " $";
  }

  // PLUS BUTTON
  plusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantity = btn.nextElementSibling;
      quantity.textContent = parseInt(quantity.textContent) + 1;
      updateTotal();
    });
  });

  // MINUS BUTTON
  minusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantity = btn.previousElementSibling;

      if (parseInt(quantity.textContent) > 0) {
        quantity.textContent = parseInt(quantity.textContent) - 1;
        updateTotal();
      }
    });
  });

  // DELETE BUTTON
  deleteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".card-body").remove();
      updateTotal();
    });
  });

  // LIKE BUTTON
  likeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked");
    });
  });

  // Initial total
  updateTotal();
});