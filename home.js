// --- Search Functionality ---
document.getElementById('searchInput').addEventListener('keyup', function(e) {
  const searchTerm = e.target.value.toLowerCase();
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    const productName = card.getAttribute('data-name');
    if (productName.includes(searchTerm)) {
      card.style.display = "flex"; // Show card
    } else {
      card.style.display = "none"; // Hide card
    }
  });
});

// --- Add to Cart Interactivity ---
document.querySelectorAll('.buy-btn').forEach(button => {
  button.addEventListener('click', () => {
    alert("Item added to cart! Ready to checkout?");
  });
});