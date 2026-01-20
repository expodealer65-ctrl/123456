document.addEventListener('DOMContentLoaded', () => {
  fetch('products/products.json')
    .then(response => response.json())
    .then(products => {
      const productList = document.getElementById('product-list');
      products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p>$${product.price}</p>
          <button>Add to Cart</button>
        `;
        productList.appendChild(productDiv);
      });
    })
    .catch(error => console.error('Error loading products:', error));
});   