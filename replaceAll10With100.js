function replaceAll10With100(){
    let arr = [10, 20, 30, 10, 300]
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === 10){
            arr[i] = 100
        }
    }
    console.log(arr)
}

replaceAll10With100()