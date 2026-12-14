function lastExtractNumber(){
    let num = 9876
    let value  = num % 10
    console.log(value)
    let a = 2;
    let b = 5;
    console.log(a ** b);
    console.log(b ** 2); 
    let x = 20;
    x += 10;
    x *= 2;
    x -= 15;
    x /= 5;
    console.log(x);
    let a1 = 10;
    let b1 = "10";
    console.log(a1 == b1);
    console.log(a1 === b1);
    let a2 = 5;
    let b2 = true;
    let c2 = "5";
    console.log(a2 == b2);
    console.log(a2 === b2);
    console.log(a2 == c2);
    console.log(a2 === c2);
    let isLoggedIn = true;
    let isBlocked = false;

    console.log(!isLoggedIn);
    console.log(!isBlocked);
    console.log(!!isLoggedIn);
}

lastExtractNumber()