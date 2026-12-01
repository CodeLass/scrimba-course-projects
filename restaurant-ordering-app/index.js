import menuArray from "./data.js"

const menu = document.getElementById('menu')
const cartEl = document.getElementById('cart-el')
const cartItems = document.getElementById('cart-items')
const modal = document.getElementById('modal')
const thanks = document.getElementById('thanks')
const thanksMessage = document.getElementById('thanks-message')
const name = document.getElementById('name')
const paymentForm = document.querySelector('#modal form')

const cart = [];

const htmlString = menuArray.map((item) => {
    return `    
        <div class="menu-item">
            <p class="menu-item-icon">${item.emoji}</p>
            <div class="menu-item-mid">
                <h2 class="menu-item-heading">${item.name}</h2>
                <p class="menu-item-desc">${item.ingredients.join(', ')}</p>
                <p class="menu-item-price">$${item.price}</p>
            </div>
            <button data-id=${item.id} class="add-btn">+</button>
        </div>
    `
}).join('')

menu.innerHTML = htmlString;

document.addEventListener('click', (e) => {
    if (!modal.classList.contains('hidden') && !modal.contains(e.target)) {
        modal.classList.toggle('hidden')
        return;
    }
    
    const classes = e.target.classList
    switch(true) {
        case classes.contains('add-btn'):
            const cartItem = menuArray.find((item) => item.id === Number(e.target.dataset.id))
            cart.push({
                id: cartItem.id,
                name: cartItem.name,
                price: cartItem.price
            })
            if (!thanks.classList.contains('hidden')) thanks.classList.toggle('hidden')
            renderCart()
            break
        case classes.contains('btn-cart-remove'): 
            removeFromCart(e.target.dataset.id)
            renderCart()
            break
        case classes.contains('btn-order'):
            modal.classList.toggle('hidden')
            break;
        default:
            return;
    }
});

paymentForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const customerName = name.value.trim().split(/\s+/)[0]
    thanksMessage.textContent = `Thanks, ${customerName}! Your order is on its way!`
    thanks.classList.toggle('hidden')
    modal.classList.toggle('hidden')
    cart.length = 0
    renderCart()
})

function renderCart() {
    let cartHtml = ''
    cart.forEach((item) => {
        cartHtml += `
            <div class="cart-item">
                <p class="cart-item-name">${item.name}</p>
                <button class="btn-cart-remove" data-id=${item.id}>Remove</button>
                <p class="cart-item-cost">$${item.price}</p>
            </div>
        `
    })
    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0)
    cartHtml += `
        <div class="cart-total">
            <p class="cart-total-text">Total price:</p>
            <p class="cart-total-price">$${cartTotal}</p>
        </div>
    `
    cartItems.innerHTML = cartHtml
    cartEl.classList.toggle('hidden', cart.length === 0)
}

function removeFromCart(itemID) {
    const index = cart.findIndex(item => item.id === Number(itemID))
    if (index !== -1) {
        cart.splice(index, 1)
    }
}