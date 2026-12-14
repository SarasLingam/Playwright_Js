 let area
 let circumference 

function findCircleAreaAndCircum(){

    const pi = 3.14
    let radius = 10
    area = pi * radius * radius
    circumference = 2 * pi * radius
    console.log("CIRCLE AREA IS " + area)
    console.log("CIRCLE CIRCUMFERENCE IS " + circumference)
}

function findTriangleAreaAndCircum(){

    let breath = 10
    let height = 12
    let a = 10;
    let b = 20;
    let c = 30
    area = 0.5 * breath * height
    circumference = a * b * c
    console.log("TRIANGLE AREA IS " + area)
    console.log("TRIANGLE CIRCUMFERENCE IS " + circumference)
}

function findSquareAreaAndCircum(){

    let a = 10;
  
    area = a * a
    circumference = 4 * a
    console.log("SQUARE AREA IS " + area)
    console.log("SQUARE CIRCUMFERENCE IS " + circumference)
}

function findRectangleAreaAndCircum(){

    let a = 10;
    let b = 20;
    area = a * b
    circumference = 2 * (a + b)
    console.log("RECTANGLE AREA IS " + area)
    console.log("RECTANGLE CIRCUMFERENCE IS " + circumference)
}

findCircleAreaAndCircum()
findTriangleAreaAndCircum()
findSquareAreaAndCircum()
findRectangleAreaAndCircum()