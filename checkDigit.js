function checkDigit(){
    let number = 999
    if(number < 0){
        console.log("This is negative number, pls ignore")
    } else if(number >= 0 && number <= 9){
        console.log("This is single digit")
    }else if(number >= 10 && number <= 99){
        console.log("This is two digit")
    }else{
        console.log("This is more than 2 digit")
    }
}
checkDigit()