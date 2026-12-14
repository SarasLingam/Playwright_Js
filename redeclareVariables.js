function reDeclaration(){
    let n1 = 100
    var n2 = 200
    const n3 = 300
   // let n1 = 400
    n1 = 500
    var n2 = 600
    n2 = 700
    // const n3 = 800
    // n3 = 900

    console.log(n1)
    console.log(n2)
    console.log(n3)
}

reDeclaration()