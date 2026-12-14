function searchArrayElement(){
    let arr = [10, 15, 20, 25, 16]
    let searchElement = 16
    for(let i = 0; i < arr.length ; i++){
        if(arr[i] === searchElement){
            console.log("Searched Element is displayed in an array")
            break
        }
    }
}

searchArrayElement()