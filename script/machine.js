console.log("machine added");

// Machine id <- Inout value
function getvalueFromInput (id){
 const input =document.getElementById(id);
 const value = input.value;
 console.log(id, value);
 return value;
}

// Machine -> Blance 
function getBlance(){
    const balaceElement = document.getElementById("balance")
    const balance = balaceElement.innerText;
    console.log("Current balance", Number (balance) );
    return Number (balance)
}

// Machine value -> Set balance
function setBalance(value){
    const balaceElement = document.getElementById("balance")
balaceElement.innerText=value;
}


// machine id > hide all > show id
function showOnly(id){
    
    const Addmoney = document.getElementById("Add-money");
    const cashOut = document.getElementById("cashOut");
    document.getElementById("transferMoney").classList.add("hidden");
    document.getElementById("getBonus").classList.add("hidden");
    document.getElementById("payBill").classList.add("hidden");
    // console.log(`add money - ${Addmoney} ${cashOut}`);
    // sobai ke hidr kore daw
    Addmoney.classList.add("hidden");
    cashOut.classList.add("hidden");

    // id wala element ta ke show kore daw
    const  seleted = document.getElementById(id);
    seleted.classList.remove("hidden");
}

