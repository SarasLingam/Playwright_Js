function getLargestNumberInArray(){
    let arr = [10, 20, 30, 40, 50]
    let large = arr[0] 
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > large){
            large = arr[i]
        }
    }
    console.log("Largest Number is " + large)
}

getLargestNumberInArray()