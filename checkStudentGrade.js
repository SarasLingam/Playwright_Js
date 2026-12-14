function checkStudentGrade(){
    let studentMarks = 89
    if(studentMarks >=90 && studentMarks <= 100){
        console.log("GRADE A")
    }else if(studentMarks >=75 && studentMarks <= 89){
        console.log("GRADE B")
    }else if(studentMarks >=60 && studentMarks <= 74){
        console.log("GRADE C")
    }else if(studentMarks >=0 && studentMarks <= 59){
        console.log("FAIL")
    }else{
        console.log("Invalid Marks")
    }
}

checkStudentGrade()