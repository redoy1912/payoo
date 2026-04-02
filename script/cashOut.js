document.getElementById("cashOut-btn" )
.addEventListener("click", function(){
      // get the agent number and validate
      const cashOutNumber = getvalueFromInput("cashOut-number");
      if(cashOutNumber.length != 11){
        alert("cashout number")
        return;
      }
      // //    get the amount
    const cashOutAmount = getvalueFromInput("cashOut-amount")

   const currentBalance = getBlance();

  // // calculate the newBalance
const newBalance = currentBalance - Number(cashOutAmount);
console.log(newBalance);
if(newBalance < 0){
    alert("Invalid Amount")
    return;
}

// //   get the pin and verify
const pin =getvalueFromInput("cashOut-pin")
if(pin === "1234"){
    alert("Invalid Successfull")
   setBalance(newBalance);
}else{
    alert("Invaild pin")
    return;
}

})



// document.getElementById("cashOut-btn" )
// .addEventListener("click",function(){
//     // get the agent number and validate
//    const cashOutNumberInput = document.getElementById("cashOut-number");
//    const cashOutNumber = cashOutNumberInput.value;
//    console.log(cashOutNumber);
//     if(cashOutNumber.length != 11){
//         alert("Invalid agent number")
//         return;
//     }
// //    get the amount 
//  const cashOutAmountInput = document.getElementById("cashOut-amount");
//  const cashOutAmount = cashOutAmountInput.value;
//  console.log(cashOutAmount);

// //   get the current Balance
//   const balaceElement = document.getElementById("balance")
//   const balance = balaceElement.innerText;
//   console.log(balance);

// // calculate the newBalance
// const newBalance = Number(balance) - Number(cashOutAmount);


// if(newBalance < 0 ){
//     alert("Invalid amount")
//     return;
// }

// //   get the pin and verify
//    const cashoutPinInput =document.getElementById("cashOut-pin")
//    const pin = cashoutPinInput.value;
//    if(pin == "1234"){
//     //  5:1 true:: show and alert: set balance
//     alert("cashout Successfull")
//     console.log("new balance", newBalance);
//     balaceElement.innerText=newBalance;
//    }else{
//     //  5:1 false:: show and alert: set balance
//     alert("Invalid pin")
//     return;
//    }
// })