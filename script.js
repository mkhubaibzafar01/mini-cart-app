let cart = [];
const cartList = document.getElementById('cart-list');
const totalPriceDisplay = document.getElementById('total-price');
const subtotalDisplay = document.getElementById('subtotal');
function addItem(name,price){
    let product = {
        name: name,
        price: price
    };
    cart.push (product)
    updateDisplay();
}
function updateDisplay () {
   cartList.innerHTML = '';
   if(cart.length === 0){
    cartList.innerHTML = '<p id="empty-msg">Your Cart is empty</p>';
   }
   let total = 0;
   cart.forEach((item) => {
    const itemDiv = document.createElement('div')
    itemDiv.className = 'cart-item';
   itemDiv.innerHTML = `<h4>${item.name}</h4> <h4>$${item.price.toFixed(2)}</h4>`;
    cartList.appendChild(itemDiv);
    total += item.price
   })
   subtotalDisplay.innerText = total.toFixed(2);
   totalPriceDisplay.innerText= total.toFixed(2);
}