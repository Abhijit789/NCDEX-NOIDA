// Higher order function : A function which accept the function as an argument or return new function.

// function parent(){
//     console.log("Higher order function");
    
//     return ()=>{
//         console.log("Child function");
//         return ()=>{
//             console.log("Grand child");
            
//         }
        
//     }
// }
// parent()()();

// function makePayment(amount,paymentMode){
//     if(paymentMode==="UPI"){
//         return ()=>{
//             console.log(`Thank you we have received ${amount} by ${paymentMode}`);
            
//         }
//     }else if(paymentMode==="Creditcard"){
//         return ()=>{
            
//             console.log(`Thank you we have received ${amount} by ${paymentMode}`);
//         }
//     }else if(paymentMode==="cash"){
//         return ()=>{
            
//             console.log(`Thank you we have received ${amount} by ${paymentMode}`);
//         }
//     }else{
//         return ()=>{
//             console.log(`invalid payment mode!`);
            
//         }
//     }

// }
// makePayment(500,"UPI")();
// makePayment(1500,"cash")();
// makePayment(2500,"Creditcard")();
// makePayment(2500,"Debitcard")();




// Callback function : A callback function is a function passed as an argument into another function, which then invokes it inside its body to complete a task or action.

function makePayment(amount,paymentMode,callback){
    console.log("Welcome to store");
    callback(amount,paymentMode);
    console.log("Thank for shopping with us!");
    
    
}

function payment(amount,paymentMode){
   console.log(`Thank you we have received ${amount} by ${paymentMode}`);
}

makePayment(1500,"UPI",payment)
makePayment(1500,"Credit",payment)
makePayment(1500,"Debit",payment)
makePayment(1500,"Cash",payment)


