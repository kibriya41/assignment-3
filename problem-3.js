
function finalScore (examInfo){

    const total = examInfo.right + examInfo.wrong + examInfo.skip;

    if(typeof examInfo === 'object' && total <= 100){
        const mark = examInfo.right - examInfo.wrong * 0.5;

        return Math.round(mark);
    }
    else{  
        return 'Invalid'
    }
         
}


console.log(finalScore({ right: 50, wrong: 10, skip: 40 }));
