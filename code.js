var plus = document.getElementsByClassName("fa-plus-circle");
var minus = document.getElementsByClassName("fa-minus-circle");
var quantity = document.getElementsByClassName("quantity");
var total = document.getElementsByClassName("total");

let counter1 = 0;
let counter2 = 0;
let counter3 = 0;

function updateTotal() {
    counter1 = Number(quantity[0].innerHTML) * 100;
    counter2 = Number(quantity[1].innerHTML) * 20;
    counter3 = Number(quantity[2].innerHTML) * 50;

    total[0].innerHTML = counter1 + counter2 + counter3;
}

plus[0].onclick = function() {
    quantity[0].innerHTML = Number(quantity[0].innerHTML) + 1;
    updateTotal();
}

minus[0].onclick = function() {
    if (Number(quantity[0].innerHTML) > 0) {
        quantity[0].innerHTML = Number(quantity[0].innerHTML) - 1;
        updateTotal();
    }
}

plus[1].onclick = function() {
    quantity[1].innerHTML = Number(quantity[1].innerHTML) + 1;
    updateTotal();
}

minus[1].onclick = function() {
    if (Number(quantity[1].innerHTML) > 0) {
        quantity[1].innerHTML = Number(quantity[1].innerHTML) - 1;
        updateTotal();
    }
}

plus[2].onclick = function() {
    quantity[2].innerHTML = Number(quantity[2].innerHTML) + 1;
    updateTotal();
}

minus[2].onclick = function() {
    if (Number(quantity[2].innerHTML) > 0) {
        quantity[2].innerHTML = Number(quantity[2].innerHTML) - 1;
        updateTotal();
    }
}





var hearts = document.getElementsByClassName("fa-heart");

hearts[0].onclick = function() {
    hearts[0].style.color = "red";
}

hearts[1].onclick = function() {
    hearts[1].style.color = "red";
}

hearts[2].onclick = function() {
    hearts[2].style.color = "red";
}



var trash = document.getElementsByClassName("fa-trash-alt");

trash[0].onclick = function() {
    quantity[0].innerHTML = 0;
    updateTotal();
    trash[0].parentElement.parentElement.parentElement.remove();
}

trash[1].onclick = function() {
    quantity[1].innerHTML = 0;
    updateTotal();
    trash[1].parentElement.parentElement.parentElement.remove();
}

trash[2].onclick = function() {
    quantity[2].innerHTML = 0;
    updateTotal();
    trash[2].parentElement.parentElement.parentElement.remove();
}
