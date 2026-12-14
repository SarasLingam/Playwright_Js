function arithmeticOpertors(){
    let operation = "add"
    let a = 10
    let b = 20
    let c
    if(operation == "addition"){
        c = a + b
    } else if(operation == "sub"){
        c = a - b
    }else if(operation == "multiply"){
        c = a * b
    }else if(operation == "division"){
        c = a / b
    }else if(operation == "modulus"){
        c = a % b
    } else{
        c = a ** b
    }
    let x = 20;
    console.log(--x);
    console.log(x);
    console.log(c)
}

arithmeticOpertors()