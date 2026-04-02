console.log("Login funcatily commitue");


document.getElementById('login-btn')
.addEventListener("click", function(){
    // get the mobile number input
    const numberInput = document.getElementById("input-number")
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    // get the pin input
     const inputPin = document.getElementById("input-pin");
     const pin = inputPin.value;
     console.log(pin);

    //  match pin and mobile number
    if(contactNumber== "01729546604" && pin== "1234"){
        // 3-1 true:::>> alart> homepage
        alert("login Success");

        // window.location.replace("/home.html").....replace babhur korle ager jines ta brouse e dekhabe nh .
        // Ar assien babhur korle brouse e dekhabe 
         window.location.assign("/home.html")
    }else{
       // 3-2 false:::>> alart> homepage 
       alert("login Failed");
       return
    }
    
})

