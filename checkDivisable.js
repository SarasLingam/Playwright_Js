function checkDivision(){
    let number = 31
    if(number % 3 === 0 && number % 5 === 0){
        console.log("This is divisable by both 3 and 5")
    }else{
        console.log("This is not divisable by both 3 and 5")
    }
}

checkDivision()