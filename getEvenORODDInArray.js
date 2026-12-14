function printEvenOrODD(){
    let arr = [2, 4, 7, 8, 10, 15]
    for(let i = 0; i < arr.length ; i++){
        if(arr[i] % 2 === 0){
            console.log(arr[i] + " is even number")
        }else{
            console.log(arr[i] + " is odd number")
        }
    }
}

printEvenOrODD()

