let cartCount = 0;
let total = 0;

let pizzaQty=0;
let burgerQty=0;
let friedriceQty=0;

function addToCart(item, price) {

    cartCount++;
    total += price;

    if(item == "Pizza"){
        pizzaQty++;
    }

    else if(item == "Burger"){
        burgerQty++;
    }

    else if(item == "Fried Rice"){
        friedriceQty++;
    }

    document.getElementById("cart").innerText =
        "Cart: " + cartCount +
        " | Total: ₹" + total;

    document.getElementById("bill").innerHTML =

        "Pizza × " + pizzaQty + "<br>" +

        "Burger × " + burgerQty + "<br>" +

        "Fried Rice × " + friedriceQty;
}
 function removeFromCart(item, price){

    if(cartCount > 0){

        cartCount--;
        total -= price;

        if(item == "Pizza" && pizzaQty > 0){
            pizzaQty--;
        }

        else if(item == "Burger" && burgerQty > 0){
            burgerQty--;
        }

        else if(item == "Fried Rice" && friedriceQty > 0){
            friedriceQty--;
        }

        document.getElementById("cart").innerText =
            "Cart: " + cartCount +
            " | Total: ₹" + total;

        document.getElementById("bill").innerHTML =

            "Pizza × " + pizzaQty + "<br>" +

            "Burger × " + burgerQty + "<br>" +

            "Fried Rice × " + friedriceQty;
    }
}
