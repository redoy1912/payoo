document.getElementById("add-money-btn")
.addEventListener("click", function(){
    
//   1.  Bank account get
    const bankaccount = getvalueFromInput("add-money-bank");
    if(bankaccount == "Select a Bank"){
        alert("place select e bank")
        return;
    }

    // Get bank account number
    const accNo = getvalueFromInput("add-money-number");
   if(accNo.length != 11){
    alert("Invalied acc no");
    return
   }

//    Get the Amount number 
   const amount = getvalueFromInput("add-money-amount")
   const currentBlance = getBlance()
    const newBalance = currentBlance + Number(amount);
    
    const pin = getvalueFromInput ("add-money-pin");
    if(pin == "1234"){
        alert(`Add money successfull
             ${bankaccount}
              at ${new Date}`)
        setBalance(newBalance);
    }else{
        alert("Invalid Pin");
        return;
    }
})