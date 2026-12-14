function checkElectricity(){
    let electricityunit = 119
    let electricityCharge
    if(electricityunit <= 100){
        electricityCharge = electricityunit * 2
    } else if(electricityunit >= 101 && electricityunit <= 200){
        electricityCharge = electricityunit * 3
    }else{
        electricityCharge = electricityunit * 5
    }
    console.log(electricityCharge)

}

checkElectricity()