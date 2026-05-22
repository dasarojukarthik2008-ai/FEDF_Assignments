function loginVerification() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email == "" || password == "") {
        alert("All fields are required to fill!");
        return false;
    }

    if(!email.includes("@") || !email.includes(".")) {
        alert("Enter valid E-mail ID");
        return false;
    }

    if(password.length < 8) {
        alert("Password should consits at least 8 characters!");
        return false;
    }

    document.getElementById("result").innerHTML = 
    "Login Successful!"
    return false;
}