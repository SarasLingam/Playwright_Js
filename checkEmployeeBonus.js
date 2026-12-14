function checkEmployeeBonus(){
    let experience = 5
    let rating = 4
    if(experience >= 3 && rating >=4){
        console.log("Eligible for bonus")
    }else{
        console.log("Not Eligible for Bonus")
    }
}

checkEmployeeBonus()