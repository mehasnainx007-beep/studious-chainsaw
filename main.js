// ========================================
// Apex Digital Marketing
// main.js
// ========================================

// Wait until page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Smooth Scroll
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // ===============================
    // Navbar Background on Scroll
    // ===============================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.background = "rgba(2,6,23,0.97)";
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

        } else {

            header.style.background = "rgba(15,23,42,.9)";
            header.style.boxShadow = "none";

        }

    });

    // ===============================
    // Reveal Animation
    // ===============================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });

    document.querySelectorAll("section").forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });

    // ===============================
    // Animated Counter
    // ===============================

    const counters = document.querySelectorAll(".stat h2");

    counters.forEach(counter => {

        const updateCounter = () => {

            const targetText = counter.innerText.replace(/\D/g, "");

            const target = Number(targetText);

            let count = Number(counter.getAttribute("data-count")) || 0;

            const increment = Math.ceil(target / 80);

            if (count < target) {

                count += increment;

                if (count > target) count = target;

                counter.setAttribute("data-count", count);

                if (counter.innerText.includes("%"))
                    counter.innerText = count + "%";
                else if (counter.innerText.includes("+"))
                    counter.innerText = count + "+";
                else
                    counter.innerText = count;

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    });

    // ===============================
    // Active Navigation
    // ===============================

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(l => l.classList.remove("active"));

            link.classList.add("active");

        });

    });

});

// ========================================
// Back To Top Button
// ========================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.display = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===========================
// Mobile Navigation
// ===========================

const hamburger = document.querySelector(".hamburger");

const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("open");

        navMenu.classList.toggle("active");

    });

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            hamburger.classList.remove("open");

            navMenu.classList.remove("active");

        });

    });
    /* Register Password Toggle */

const pass1=document.querySelector(".togglePass1");

const pass2=document.querySelector(".togglePass2");

if(pass1){

pass1.onclick=()=>{

const input=document.getElementById("password");

if(input.type==="password"){

input.type="text";

pass1.classList.replace("fa-eye","fa-eye-slash");

}else{

input.type="password";

pass1.classList.replace("fa-eye-slash","fa-eye");

}

};

}

if(pass2){

pass2.onclick=()=>{

const input=document.getElementById("confirmPassword");

if(input.type==="password"){

input.type="text";

pass2.classList.replace("fa-eye","fa-eye-slash");

}else{

input.type="password";

pass2.classList.replace("fa-eye-slash","fa-eye");

}

};

}

/* Password Strength */

const password=document.getElementById("password");

const bar=document.getElementById("strengthBar");

const text=document.getElementById("strengthText");

if(password){

password.addEventListener("keyup",()=>{

let value=password.value;

let strength=0;

if(value.length>=8) strength++;

if(/[A-Z]/.test(value)) strength++;

if(/[0-9]/.test(value)) strength++;

if(/[^A-Za-z0-9]/.test(value)) strength++;

switch(strength){

case 1:

bar.style.width="25%";

bar.style.background="red";

text.innerHTML="Weak Password";

break;

case 2:

bar.style.width="50%";

bar.style.background="orange";

text.innerHTML="Medium Password";

break;

case 3:

bar.style.width="75%";

bar.style.background="#38bdf8";

text.innerHTML="Strong Password";

break;

case 4:

bar.style.width="100%";

bar.style.background="limegreen";

text.innerHTML="Very Strong Password";

break;

default:

bar.style.width="0%";

text.innerHTML="Password Strength";

}

});

}

/* Register Form Validation */

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

e.preventDefault();

const pass=document.getElementById("password").value;

const confirm=document.getElementById("confirmPassword").value;

if(pass!==confirm){

alert("Passwords do not match.");

return;

}

alert("Registration Successful!");

registerForm.reset();

bar.style.width="0%";

text.innerHTML="Password Strength";

});
/* Reset Password */

const resetForm=document.getElementById("resetPasswordForm");

if(resetForm){

resetForm.addEventListener("submit",(e)=>{

e.preventDefault();

const p1=document.getElementById("newPassword").value;
const p2=document.getElementById("confirmNewPassword").value;

if(p1!==p2){

alert("Passwords do not match.");

return;

}

alert("Password Updated Successfully!");

window.location="login.html";

});

}

/* Toggle New Password */

document.querySelectorAll(".toggleNewPass,.toggleConfirmPass").forEach(icon=>{

icon.addEventListener("click",()=>{

const input=icon.previousElementSibling;

if(input.type==="password"){

input.type="text";

icon.classList.replace("fa-eye","fa-eye-slash");

}else{

input.type="password";

icon.classList.replace("fa-eye-slash","fa-eye");

}

});
// login.js

window.location.href = "index.html";
});
}

}