

// Problem 1: Word Frequency Counter
// Function name: wordFrequency(sentence)
// Statement: Count how many times each word appears in a sentence and return the result as
// an object.
// Rules:
// ● Ignore case differences
// ● Ignore extra spaces
// Test case 1
// Input: "I love JS and I love coding and JS is fun"
// Output: { i: 2, love: 2, js: 2, and: 2, coding: 1, is: 1, fun: 1 }


function wordFrequency(sentence){
    // console.log(sentence); find the string 

    let words = sentence.split(' ');
    // console.log(words); // finds words as an array
    let wordObj = {};

    
    for(word of words){
        // console.log(word); // finds every word as string
        let finalWord = word.toLowerCase().trim()
        if (wordObj.hasOwnProperty(finalWord)) {
            wordObj[finalWord] = wordObj[finalWord] + 1;
        }
        else{
            wordObj[finalWord] = 1;
        }
    }
    // return sentence;
    return wordObj;
}

let myStr = 'i am sajal mazumder and I am a web developer and i am learning my best from programming hero'
let result = wordFrequency(myStr);
// console.log(result);






function wordCounter (sentences){
    console.log(sentences); // finds string

    let words = sentences.split(' ');
    let wordObject = {};

    for(word of words ){
        let countWord = word.toLowerCase().trim();

        if (wordObject.hasOwnProperty(countWord)) {
            wordObject[countWord]++;
        }
        else{
            wordObject[countWord] = 1;
        }
    }
    return wordObject;
}

let myString = "i am a teacher and i am also A learner in programming Hero community. I try my best for My learning coding."

let output = wordCounter(myString);
// console.log(output);




// function countWord(sentences){
//     let words = sentences.split(' ');
//     let countObj = {};

//     for(word of words ){
//         let countWord = word.toLowerCase();
//         if (countObj.hasOwnProperty(countWord)) {
//             countObj[countWord]++;
//         }
//         else{
//             countObj[countWord] = 1;
//         }
//     }
//     return countObj;
// }


// let strMY = 'i am a teacher and i am also A learner in programming Hero community I try my best for My learning coding'

// let outPut = countWord(strMY);
// console.log(outPut);



function countingWord(sentences){
    let words = sentences.split(' ');
    let countWordObj = {};

    for(word of words){
        let finalWord = word.toLowerCase();

        if (countWordObj.hasOwnProperty(finalWord)) {
            countWordObj[finalWord]++;
        }
        else{
            countWordObj[finalWord] = 1;
        }
    }
    return countWordObj;
}

let mySentence = 'i am sajal and i am a teacher'
let objReslut = countingWord(mySentence);
console.log(objReslut);