// problem-1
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

// problem-2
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

// problem-3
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

// problem-4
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

// problem-5
function  analyzeText(str) {
    if(typeof str === 'string' && str.length !== 0){
        let totalWords = str.split(' ').join('').length;
        let words = str.split(' ');
        let longword = words[0];
         
        for(const word of words){
            if(word.length > longword.length)
                longword = word;
        }
       return {longwords: longword, token: totalWords}
    }
    else{
        return 'Invalid';
    }
}