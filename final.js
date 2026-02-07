
function newPrice(currentPrice, discount){
    if(typeof currentPrice === "number" && typeof discount === "number" && discount >= 0 && discount <= 100){
        const discountAmount = currentPrice * discount / 100;
        const discountPrice = (currentPrice - discountAmount).toFixed(3);
        return discountPrice;
    }
    else{
        return "Invalid"
    }
}


function validOtp(otp) {
    if(typeof otp === 'string'){
        if( otp.startsWith('ph-') && otp.length === 8){
            return true;
        }
        else{
            return false;
        }
    }
    else{
        return 'Invalid'
    }
}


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


function gonoVote(array){
    
    if(Array.isArray(array)){
        
        let ha = 0;
        let na = 0;
        for(const item of array){
           if(item === 'ha'){
            ha++;
           }
           else if(item === 'na'){
            na++;
           }
        }
        if(ha > na){
            return true;
        }
        else if(ha === na){
            return 'equal';
        }
        else{
            return false;
        }
    }
    else{
        return 'Invalid'
    }  
}
