function copyArray(){
    let arr = [5, 10, 15, 20, 25]
    let arr1 = []
    for(let i = 0; i < arr.length; i++){
        arr1[i] = arr[i]
    }
    console.log(arr1)
}

copyArray()