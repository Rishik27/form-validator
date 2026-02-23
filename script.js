const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const toggleBtn = document.getElementById("togglePassword");
const pwd = document.getElementById("password");
const confirmPwd = document.getElementById("confirmPassword");
const toggle = document.getElementById("togglePassword");

const fill = document.getElementById("strengthFill");
const text = document.getElementById("strengthText");

const toggleConfirm = document.getElementById("toggleConfirm");

const rules = {
    len: document.getElementById("len"),
    lower: document.getElementById("lower"),
    upper: document.getElementById("upper"),
    num: document.getElementById("num"),
    special: document.getElementById("special")
};

// Toggle password visibility
toggle.addEventListener("click",()=>{
    const type = pwd.type === "password" ? "text" : "password";
    pwd.type = type;
});

toggleConfirm.addEventListener("click", () => {
    confirmPwd.type = confirmPwd.type === "password" ? "text" : "password";
});

// Strength checker
pwd.addEventListener("input",()=>{

    const val = pwd.value;
    let score = 0;

    if(val.length >= 8){ rules.len.classList.add("valid"); score++; }
    else rules.len.classList.remove("valid");

    if(/[a-z]/.test(val)){ rules.lower.classList.add("valid"); score++; }
    else rules.lower.classList.remove("valid");

    if(/[A-Z]/.test(val)){ rules.upper.classList.add("valid"); score++; }
    else rules.upper.classList.remove("valid");

    if(/[0-9]/.test(val)){ rules.num.classList.add("valid"); score++; }
    else rules.num.classList.remove("valid");

    if(/[!@#$%^&*]/.test(val)){ rules.special.classList.add("valid"); score++; }
    else rules.special.classList.remove("valid");

    const percent = (score/5)*100;
    fill.style.width = percent+"%";

    if(score<=2){
        fill.style.background="red";
        text.innerText="Weak";
    }
    else if(score<=4){
        fill.style.background="orange";
        text.innerText="Medium";
    }
    else{
        fill.style.background="green";
        text.innerText="Strong";
    }
});

form.addEventListener("submit", function(e){
    e.preventDefault();

    const isRequired = checkRequired([username,email,password,confirmPassword]);
    let isFormValid = isRequired;

    if(isRequired){
        const isUsernameValid = checkLength(username,3,15);
        const isEmailValid = checkEmail(email);
        const isPasswordValid = checkLength(password,6,12);
        const isPasswordMatch = checkPassword(password, confirmPassword);

        isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordMatch;
    }

    if(isFormValid){
        alert("REGISTRATION SUCCESSFUL!");
        form.reset();
        document.querySelectorAll(".form-group").forEach((group) => {
            group.className = "form-group";
        });
    }
});

function checkRequired(inputArray) {
    let isValid = true;

    inputArray.forEach((input) => {
        if (input.value.trim() === "") {
            showError(input, `${formatFieldName(input)} is required`);
            isValid = false;
        } else {
            showSuccess(input);
        }
    });

    return isValid;
}

function checkLength(input, min, max){
    if(input.value.length < min){
        showError(input, `${formatFieldName(input)} must be at least ${min} characters`);
        return false;
    } 
    else if(input.value.length > max){
        showError(input, `${formatFieldName(input)} must be less than ${max} characters`);
        return false;
    } 
    else {
        showSuccess(input);
        return true;
    }
}

function checkEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(regex.test(email.value.trim())){
        showSuccess(email);
        return true;
    } else {
        showError(email, "Email is not valid");
        return false;
    }
}

function checkPassword(password, confirmPassword) {
    if(password.value !== confirmPassword.value){
        showError(confirmPassword, "Passwords do not match");
        return false;
    }
    return true;
}

function formatFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function showError(input, message){
    const formGroup = input.parentElement;
    formGroup.className = "form-group error";
    const large = formGroup.querySelector("large");
    large.innerText = message;
}

function showSuccess(input) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group success";
}

// Toggle password visibility
toggleBtn.addEventListener("click", function () {
    const type = password.type === "password" ? "text" : "password";
    password.type = type;
    confirmPassword.type = type;
});

document.addEventListener("DOMContentLoaded", () => {

const pwd = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

// Toggle visibility (ALWAYS works now)
toggle.addEventListener("click", () => {
    if (pwd.type === "password") {
        pwd.type = "text";
    } else {
        pwd.type = "password";
    }
});

});

function toggleVisibility(input, icon){
    if(input.type === "password"){
        input.type = "text";
    } else {
        input.type = "password";
        icon.textContent = "👁";
    }
}

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", ()=>{
    toggleVisibility(password, togglePassword);
});

toggleConfirm.addEventListener("click", ()=>{
    toggleVisibility(confirmPassword, toggleConfirm);
});
