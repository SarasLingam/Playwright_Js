function getSmallestNumberInArray(){
    let arr = [5, 10, 15, 20, 25]
    let smallest = arr[0]
    for(let i = 0; i <arr.length; i++){
        if(arr[i] < smallest){
            smallest = arr[i]
        }
    }
    console.log("Smallest Number is " + smallest)
}

getSmallestNumberInArray()