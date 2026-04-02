document.getElementById("transfer-btn")
.addEventListener("click", function () {

    const number = document.getElementById("transfer-number").value;
    const amount = parseFloat(document.getElementById("transfer-amount").value);
    const pin = document.getElementById("transfer-pin").value;

    const balance = document.getElementById("balance");
    let currentBalance = parseFloat(balance.innerText);

    // validation
    if (number.length !== 11) {
        alert("Invalid number");
        return;
    }

    if (pin !== "1234") {
        alert("Wrong pin");
        return;
    }

    if (amount > currentBalance) {
        alert("Not enough balance");
        return;
    }

    // balance update
    currentBalance -= amount;
    balance.innerText = currentBalance;

    alert("Money transferred successfully!");
});