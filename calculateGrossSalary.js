function calculateGrossSalary(){
    let basicPay = 35000
    let HRA = (20 / 100) * basicPay
    let DA = (10 / 100) * basicPay
    let bonus = 5000
    let grossSalary = basicPay + HRA + DA + bonus
    console.log(grossSalary)
}

calculateGrossSalary()