function classifyTemperature(){
    let temp = 34
    if(temp >= 30){
        console.log("Temperature is HOT")
    } else if (temp >= 18 && temp <= 29){
        console.log("Temperature is MODERATE")
    }else{
        console.log("Temperature is COLD")
    }

}

classifyTemperature()