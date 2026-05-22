function formValidate() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phone").value;

    if(name == "" || email == "" || password == "" || phone == "") {
        alert("All fileds are required");
        return false;
    }

    if(!email.includes("@") || !email.includes(".")) {
        alert("Enter valid email");
        return false;
    }

    if(password.length < 8) {
        alert("Password must contain minimum of 8 characters!");
        return false;
    }

    if(phone.length != 10) {
        alert("Phone number must contain 10 digits!");
        return false;
    }

    alert("Form Submitted Successfully!");
    return true;
}