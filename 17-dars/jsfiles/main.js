const firstNameEl=document.querySelector("#firstName")
const lastNameEl=document.querySelector("#lastName")
const emailEl=document.querySelector("#email")
const signupFormEl=document.querySelector("#signupForm")
const passwordEl=document.querySelector("#password")
const confirmationEl=document.querySelector("#confirmPassword")
const emailErrorDiv=document.querySelector("#emailError")


firstNameEl.addEventListener('input',function(e){
    const firstName=firstNameEl.value
    const errorDiv=document.getElementById("firstNameError")

    if(!validateName(firstName)){
        console.log({length:firstName.length})
        firstNameEl.classList.add("error")
        errorDiv.textContent="Ism kamida 3 ta harf bo'lishi kerak";
        errorDiv.style.display="block";
    }else{
        firstNameEl.classList.remove("error")
        errorDiv.style.display="none";
    }
})

lastNameEl.addEventListener('input',function(e){
    const lastName=lastNameEl.value
    const errorDiv=document.getElementById("lastNameError")

    if(!validateName(lastName)){
        console.log({length:lastName.length})
        lastNameEl.classList.add('error')
        errorDiv.textContent="Familiya kamida 4 ta harf bo'lishi kerak";
        errorDiv.style.display-"block";
    }else{
        lastNameEl.classList.remove("error")
        errorDiv.style.display="none";
    }
})

emailEl.addEventListener('input',function(e){
    const email=emailEl.value
    const errorDiv=document.getElementById("emailError")


    if(!validateEmail(email)){
        emailEl.classList.add("error")
        errorDiv.textContent="Emailda kamida bitta @,bitta . orasida harf bo'lishi kerak ";
        errorDiv.style.display="block";
    }else{
        errorDiv.classList.remove("error")
        errorDiv.style.display="none";
    }
})
passwordEl.addEventListener("input",function(e){
    const password=passwordEl.value
    const errorDiv=document.getElementById("passwordError")
    if(!validatePassword(password)){
        errorDiv.classList.add("error")
        errorDiv.textContent="password kamida 6 ta belgidan iborat bo'lishi kerak";
        errorDiv.style.display="block";
    }else{
        errorDiv.classList.remove("error")
        errorDiv.style.display="none";
    }

})

confirmationEl.addEventListener("input",function(e){
    const password=passwordEl.value
    const confirmPassword=confirmationEl.value
    const errorDiv=document.getElementById('confirmPasswordError')
    
    if(!validateEmail(confirmPassword) || password!==confirmPassword){
        confirmPassword.classList.add("error")
        errorDiv.textContent="confirma password 6 ta raqamdan iborat bo'lishi kerak va password bilan bir xil bo'lishi kerak"
        errorDiv.style.display="block";
    }else{
        errorDiv.classList.remove("error")
        errorDiv.style.display
    }


})