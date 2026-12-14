function withdrawMoney(){
    let accountActive = true;
    let pinCorrect = true;
    let balance = 10000;
    let withdrawalAmount = 5000;
    if(accountActive == true && pinCorrect == true && balance >= withdrawalAmount){
        console.log("Transaction successful")
    }else{
        console.log("Transaction Not Successful.")
    }

}

withdrawMoney()