/* console.log(n1)
console.log(n2)
console.log(n3)
*/

function getglobalVariables(){
    let n1 = 100
    var n2 = 200
    const n3 = 300
    console.log(n1)
    console.log(n2)
    console.log(n3)
    if(true){
        console.log(n1)
        console.log(n2)
        console.log(n3)

    }

}

getglobalVariables()