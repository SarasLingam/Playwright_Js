function checkStudentPassFail(){
    let maths = 45;
    let science = 38;
    let english = 60;
    let percentage = 47.6;
    if(maths >= 40 && science >= 40 && english>= 40 && percentage >= 40){
        console.log("PASS")
    }else{
        console.log("FAIL")
    }
}

checkStudentPassFail()