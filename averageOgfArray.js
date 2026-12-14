function averageOfArray(){
    let arr = [5, 10, 15, 20, 25]
    let sum = 0
    for(let i = 0; i < arr.length; i++){
        sum = sum + arr[i]
    }
    console.log(sum)
    console.log(sum/arr.length)
}

averageOfArray()