let char = prompt('enter a value').toLowerCase();
console.log(char);

if((char >= 'a' && char <= 'z')){
    if('aeiou'.includes(char)){
        console.log('it is a vowel');
    }else{
        console.log('it is a consonant');
    }
}else if(char>= '0' && char <= '9'){
    console.log('it is a digit');
}
else{
    console.log('it is a special character');
    
}
