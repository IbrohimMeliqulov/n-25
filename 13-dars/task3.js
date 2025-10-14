//third problem
function areAnagrams(str1, str2){ 
    let word=str1.split("").sort().join('')
    let word2=str2.split("").sort().join('')
    if(word==word2){
        return true
    }else{
        return false
    }    
}




console.log(areAnagrams("listen", "silent"))