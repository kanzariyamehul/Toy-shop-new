document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('products');

    // Mock data for products
    const products = [
        {
            name: 'Toy Car',
            price: 499,
            image: 'toy-car.jpg',
            description: 'A fun toy car for kids.'
        },
        {
            name: 'Doll',
            price: 899,
            image: 'doll.jpg',
            description: 'A beautiful doll for playtime.'
        },
        {
            name: 'Puzzle',
            price: 299,
            image: 'puzzle.jpg',
            description: 'An engaging puzzle for kids.'
        }
    ];

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');

        const productName = document.createElement('h3');
        productName.textContent = product.name;

        const productPrice = document.createElement('p');
        productPrice.textContent = `Price: ₹${product.price}`;

        const productImage = document.createElement('img');
        productImage.src = product.image;
        productImage.alt = product.name;

        const productDescription = document.createElement('p');
        productDescription.textContent = product.description;

        const addToCartBtn = document.createElement('button');
        addToCartBtn.textContent = 'Add to Cart';
        addToCartBtn.onclick = () => addToCart(product);

        productElement.appendChild(productImage);
        productElement.appendChild(productName);
        productElement.appendChild(productPrice);
        productElement.appendChild(productDescription);
        productElement.appendChild(addToCartBtn);

        productsContainer.appendChild(productElement);
    });
});

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}
