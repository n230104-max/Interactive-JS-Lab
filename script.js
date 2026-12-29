
function showVariableDemo() {

    var foodItem = "Chicken Biryani";
    let quantity = 2;
    const price = 150;

    console.log("VARIABLE DECLARATIONS");
    console.log("Food Item:", foodItem);
    console.log("Quantity:", quantity);
    console.log("Price:", price);
    console.log("Total:", price * quantity);
}


let canteenName = "Campus Bites";

function showGlobalDemo() {

    console.log("GLOBAL SCOPE");
    console.log("Canteen Name:", canteenName);
}


function showFunctionDemo() {

    function calculateBill() {
        let total = 500;
        console.log("Function Scope Total:", total);
    }

    calculateBill();
}


function showBlockDemo() {

    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("BLOCK SCOPE");
        console.log("Discount:", discount);
        console.log("GST:", gst);
    }
}


function showLexicalDemo() {

    function cart() {

        let total = 500;

        function displayTotal() {
            console.log("LEXICAL SCOPE TOTAL:", total);
        }

        displayTotal();
    }

    cart();
}


function declarationDemo() {

    console.log("FUNCTION DECLARATION");

    
    function calculateBill(price, quantity) {
        return price * quantity;
    }

    let bill = calculateBill(100, 3);

    console.log("Bill with parameters:", bill);

    function welcome() {
        console.log("Welcome to Campus Bites!");
    }

    welcome();

    
    function showMessage() {
        console.log("Order details displayed successfully");
    }

    showMessage();
}



function expressionDemo() {

    console.log("FUNCTION EXPRESSION");

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    console.log("GST on Rs.500:", calculateGST(500));
}



function arrowDemo() {

    console.log("ARROW FUNCTION");

    const calculateDiscount = (amount) => amount * 0.10;

    console.log("Discount on Rs.500:",
        calculateDiscount(500));
}



document.getElementById("anonymousButton")
    .addEventListener("click", function() {

        console.log("ANONYMOUS FUNCTION");
        console.log("Anonymous event callback executed!");

    });



function iifeDemo() {

    console.log("IIFE DEMONSTRATION");

    (function() {
        console.log("Canteen application initialized!");
    })();

}


const mouseArea = document.getElementById("mouseDemoArea");

mouseArea.addEventListener("click", function () {
    console.log("Mouse Event: Click");
});

mouseArea.addEventListener("dblclick", function () {
    console.log("Mouse Event: Double Click");
});

mouseArea.addEventListener("mouseover", function () {
    console.log("Mouse Event: Mouse Over");
});

mouseArea.addEventListener("mouseout", function () {
    console.log("Mouse Event: Mouse Out");
});

mouseArea.addEventListener("mousedown", function () {
    console.log("Mouse Event: Mouse Down");
});

mouseArea.addEventListener("mouseup", function () {
    console.log("Mouse Event: Mouse Up");
});

mouseArea.addEventListener("mousemove", function () {
    console.log("Mouse Event: Mouse Move");
});

function testMouseEvents() {
    console.log("Move your mouse over the mouse event area and try clicking it.");
}



const keyboardInput = document.getElementById("keyboardDemoInput");

keyboardInput.addEventListener("keydown", function (event) {
    console.log("Key Down:", event.key);
});

keyboardInput.addEventListener("keyup", function (event) {
    console.log("Key Up:", event.key);
});

function testKeyboardEvents() {
    keyboardInput.focus();
    console.log("Keyboard event testing started.");
}



const demoForm = document.getElementById("eventDemoForm");
const customerNameInput = document.getElementById("eventCustomerName");
const foodChoice = document.getElementById("eventFoodChoice");

customerNameInput.addEventListener("input", function () {
    console.log("Input Event:", customerNameInput.value);
});

customerNameInput.addEventListener("focus", function () {
    console.log("Focus Event: Customer name field selected.");
});

customerNameInput.addEventListener("blur", function () {
    console.log("Blur Event: Customer name field lost focus.");
});

foodChoice.addEventListener("change", function () {
    console.log("Change Event: Selected food =", foodChoice.value);
});

demoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("Submit Event");
    console.log("Customer Name:", customerNameInput.value);
    console.log("Selected Food:", foodChoice.value);
});



window.addEventListener("load", function () {
    console.log("Window Load Event: Page completely loaded.");
});

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded Event: HTML document loaded.");
});

window.addEventListener("resize", function () {
    console.log("Window Resize Event: Browser window resized.");
});

window.addEventListener("scroll", function () {
    console.log("Window Scroll Event: Page scrolled.");
});

function testWindowEvents() {
    console.log("Window and Document Events");
    console.log("Resize or scroll the browser to test these events.");
}


function inlineEventDemo() {
    console.log("INLINE EVENT HANDLING");
    console.log("Event handled directly inside the HTML element.");
}



const domEventButton = document.getElementById("domEventButton");

domEventButton.onclick = function () {
    console.log("DOM EVENT PROPERTY");
    console.log("Event handled using the onclick property.");
};



const listenerButton = document.getElementById("listenerButton");
const removeListenerButton = document.getElementById("removeListenerButton");

function listenerDemo() {
    console.log("ADD EVENT LISTENER");
    console.log("Event listener executed successfully.");
}

listenerButton.addEventListener("click", listenerDemo);

removeListenerButton.addEventListener("click", function () {
    listenerButton.removeEventListener("click", listenerDemo);
    console.log("REMOVE EVENT LISTENER");
    console.log("Event listener has been removed.");
});



const autoClickButton = document.getElementById("autoClickButton");

autoClickButton.addEventListener("click", function () {
    console.log("PROGRAMMATIC CLICK EVENT EXECUTED");
});

function triggerEventDemo() {
    console.log("Triggering button click automatically...");
    autoClickButton.click();
}



document.addEventListener("cartUpdated", function (event) {
    console.log("CUSTOM EVENT RECEIVED");
    console.log("Food Item:", event.detail.food);
    console.log("Quantity:", event.detail.quantity);
});

function generateCustomEvent() {
    const cartEvent = new CustomEvent("cartUpdated", {
        detail: {
            food: "Chicken Biryani",
            quantity: 2
        }
    });

    document.dispatchEvent(cartEvent);

    console.log("CUSTOM EVENT DISPATCHED");
}


function showAlertDemo() {
    alert("Welcome to Campus Bites!");

    console.log("ALERT BOX");
    console.log("Alert popup was displayed.");
}



function showConfirmDemo() {
    let response = confirm("Do you want to place your food order?");

    console.log("CONFIRM BOX");

    if (response) {
        console.log("User clicked OK.");
    } else {
        console.log("User clicked Cancel.");
    }
}



function showPromptDemo() {
    let customerName = prompt("Please enter your name:");

    console.log("PROMPT BOX");

    if (customerName !== null && customerName.trim() !== "") {
        console.log("Customer Name:", customerName);
    } else {
        console.log("No customer name entered.");
    }
}


const cart = [];


function addToCart(foodName, price) {

    const existingItem = cart.find(item => item.name === foodName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: foodName,
            price: price,
            quantity: 1
        });
    }

    console.log(foodName + " added to cart.");
    displayCart();
}



function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        calculateBill();
        return;
    }

    cart.forEach((item, index) => {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>Price: ₹${item.price}</p>
            </div>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeCartItem(${index})">Remove</button>
            </div>

            <strong>₹${item.price * item.quantity}</strong>
        `;

        cartItems.appendChild(itemElement);
    });

    calculateBill();
}



function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();

    console.log("Cart quantity updated.");
}



function removeCartItem(index) {

    console.log(cart[index].name + " removed from cart.");

    cart.splice(index, 1);

    displayCart();
}



function calculateSubtotal() {

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    return subtotal;
}



const calculateGST = function(amount) {
    return amount * 0.05;
};



const calculateDiscount = (amount) => {
    return amount >= 300 ? amount * 0.10 : 0;
};



function calculateBill() {

    const subtotal = calculateSubtotal();
    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const grandTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("grandTotal").textContent = grandTotal.toFixed(2);

    console.log("BILL CALCULATION");
    console.log("Subtotal:", subtotal);
    console.log("GST:", gst);
    console.log("Discount:", discount);
    console.log("Grand Total:", grandTotal);
}



document.getElementById("foodSearch").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        const foodName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = foodName.includes(searchValue) ? "" : "none";
    });

    console.log("Food search:", searchValue);
});



function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items to your cart first!");
        return;
    }

    const confirmation = confirm("Are you sure you want to place your order?");

    if (!confirmation) {
        console.log("Order cancelled.");
        return;
    }

    const customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid customer name.");
        return;
    }

    console.log("CUSTOMER:", customerName);
    console.log("ORDER DETAILS:", cart);

    alert("Thank you, " + customerName + "! Your order has been placed successfully.");

    cart.length = 0;
    displayCart();
}


const typewriter = document.getElementById('typewriter');

if (typewriter) {
    const writer = new Typewriter(typewriter, {
        loop: true,
        delay: 60,
        deleteSpeed: 30
    });

    writer
        .typeString('Welcome to Campus Bites! 🍔')
        .pauseFor(1500)
        .deleteAll()
        .typeString('Order Your Favourite Food! 🍕')
        .pauseFor(1500)
        .deleteAll()
        .typeString('Fresh Food, Happy Campus! 🍟')
        .pauseFor(1500)
        .deleteAll()
        .start();
}



if (document.getElementById("particles-js")) {

    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 60,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },

            "color": {
                "value": "#DAA520"
            },

            "shape": {
                "type": "circle"
            },

            "opacity": {
                "value": 0.6
            },

            "size": {
                "value": 3
            },

            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#DAA520",
                "opacity": 0.3,
                "width": 1
            },

            "move": {
                "enable": true,
                "speed": 2,
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out"
            }
        },

        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },

            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 0.8
                    }
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },

        "retina_detect": true
    });
}

VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3,
    scale: 1.05
});


gsap.from("#home h1", {
    duration: 1.5,
    y: -30,
    opacity: 0,
    ease: "power2.out"
});

gsap.from(".food-card", {
    duration: 1,
    y: 30,
    opacity: 0,
    stagger: 0.2,
    ease: "power2.out",
    clearProps: "all"
});

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});