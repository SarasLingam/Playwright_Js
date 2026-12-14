function reversearray(){
    let arr = [5, 10, 15, 20, 25]
    let arr1 = []
    let j = 0
    for(let i = arr.length - 1; i >= 0; i--){
        arr1[j] = arr[i]
        j++
    }
    console.log(arr1)
}

reversearray()