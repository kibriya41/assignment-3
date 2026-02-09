// ২. মোট অক্ষর গণনা (স্পেস বাদে)
//   let token = input.split(" ").join("").length;

//   // ৩. সবচেয়ে বড় শব্দ খোঁজা
//   let words = input.split(" ");
//   let longwords = words[0];

//   for (let word of words) {
//     if (word.length > longwords.length) {
//       longwords = word;
//     }
//   }

//   // ৪. রেজাল্ট অবজেক্ট রিটার্ন করা
//   return {
//     longwords: longwords,
//     token: toke



function  analyzeText(str) {
    if(typeof str === 'string' && str.length !== 0 ){
        const totalWords = str.split(' ').join('').length;
        const words = str.split(' ');
        let longword = words[0];
         
        for(const word of words){
            if(word.length > longword.length)
                longword = word;
            // console.log(word);
        }
       return {longwords: longword, token: totalWords}
    }
    else{
        return 'Invalid';
    }
}


console.log(analyzeText("Hello world"));






