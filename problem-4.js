
// function gonoVote(array) {
//     if(Array.isArray(array)){
       
//         return true;
//     }
//     else{
//         return 'Invalid'
//     }

// }


// const bote = (gonoVote(["ha", "na", "ha", "na"]));
// console.log(bote);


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


console.log(gonoVote(["ha", "na", "ha"," ff"]));

