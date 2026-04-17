let order = [];
let total = 0;

function addToOrder(item, price) {
    order.push({item, price});
    total += price;
    displayOrder();
}

function displayOrder() {
    let list = document.getElementById("orderList");
    let totalDisplay = document.getElementById("total");

    list.innerHTML = "";

    order.forEach(o => {
        let li = document.createElement("li");
        li.textContent = o.item + " - ₹" + o.price;
        list.appendChild(li);
    });

    totalDisplay.textContent = total;
}

function placeOrder() {
    if(order.length === 0){
        alert("Please add items first!");
        return;
    }


    localStorage.setItem("orders", JSON.stringify(history));

    alert("Order placed successfully! 🎉");

    order = [];
    total = 0;
    displayOrder();
   
}

window.onload = showHistory;