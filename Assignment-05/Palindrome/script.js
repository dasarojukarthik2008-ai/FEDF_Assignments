function palindrome() {
    var n = document.getElementById("n").value;
    var revN = 0;
    var temp = n;
    while(temp > 0) {
        var digit = temp % 10;
        revN = revN*10 + digit;
        temp = Math.floor(temp/10);
    }

    if(n == revN) {
        document.getElementById("answer").innerHTML = 
        revN + " is a Palindrome Number";
    }else {
        document.getElementById("answer").innerHTML = 
        revN + " is Not a Palindrome Number";
    }
}