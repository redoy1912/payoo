document.getElementById("bill-btn")
.addEventListener("click", function () {

    const type = document.getElementById("bill-type").value;
    const number = document.getElementById("bill-number").value;
    const amount = parseFloat(document.getElementById("bill-amount").value);
    const pin = document.getElementById("bill-pin").value;

    const balance = document.getElementById("balance");
    let currentBalance = parseFloat(balance.innerText);

    // validation
    if (type === "Select Bill Type") {
        alert("Please select bill type");
        return;
    }

    if (number.length !== 11) {
        alert("Invalid account number");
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

    alert(type + " bill paid successfully!");
});