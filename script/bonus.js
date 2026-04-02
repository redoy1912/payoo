document.getElementById("bonus-btn")
.addEventListener("click", function () {

    const coupon = document.getElementById("bonus-coupon").value;
    const balance = document.getElementById("balance");

    let currentBalance = parseFloat(balance.innerText);

    // coupon logic
    if (coupon === "PAYOO100") {
        currentBalance += 100;
        alert("You got 100 TK bonus!");
    }
    else if (coupon === "PAYOO500") {
        currentBalance += 500;
        alert("You got 500 TK bonus!");
    }
    else {
        alert("Invalid coupon!");
        return;
    }

    balance.innerText = currentBalance;
});