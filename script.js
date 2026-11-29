
document.getElementById("resumeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const objective = document.getElementById("objective").value;
    const education = document.getElementById("education").value;
    const skills = document.getElementById("skills").value;
    const experience = document.getElementById("experience").value;
    const personal = document.getElementById("personal").value;
    const languages = document.getElementById("languages").value;
    const hobbies = document.getElementById("hobbies").value;
    const template = document.getElementById("template").value;

    const photoFile = document.getElementById("photo").files[0];

    const photoHTML = photoFile
        ? `<img src="${URL.createObjectURL(photoFile)}" style="width:110px;height:110px;object-fit:cover;border-radius:50%;">`
        : "";

    let design = "";

    if (template === "professional") {
        design = `
        <div style="border:3px solid #222;padding:20px;font-family:Georgia;background:white;color:black">
        ${photoHTML}
        <h1 style="text-align:center;color:#17365D">${name}</h1>
        <p>${email} | ${phone}</p>
        <p>${address}</p><hr>
        <h3>CAREER OBJECTIVE</h3><p>${objective}</p>
        <h3>EDUCATION</h3><p>${education}</p>
        <h3>SKILLS</h3><p>${skills}</p>
        <h3>WORK EXPERIENCE</h3><p>${experience}</p>
        <h3>PERSONAL DETAILS</h3><p>${personal}</p>
        <h3>LANGUAGES KNOWN</h3><p>${languages}</p>
        <h3>HOBBIES</h3><p>${hobbies}</p>
        </div>`;
    }
    else if (template === "modern") {
        design = `
        <div style="background:#eaf2f8;padding:20px;font-family:Arial;color:#17365D">
        ${photoHTML}
        <div style="background:#17365D;color:white;padding:20px">
        <h1>${name}</h1>
        <p>${email} | ${phone}</p></div>
        <p>${address}</p>
        <h3>CAREER OBJECTIVE</h3><p>${objective}</p>
        <h3>EDUCATION</h3><p>${education}</p>
        <h3>MY SKILLS</h3><p>${skills}</p>
        <h3>EXPERIENCE</h3><p>${experience}</p>
        <h3>PERSONAL DETAILS</h3><p>${personal}</p>
        <h3>LANGUAGES KNOWN</h3><p>${languages}</p>
        <h3>HOBBIES</h3><p>${hobbies}</p>
        </div>`;
    }
    else {
        design = `
        <div style="background:white;padding:20px;font-family:Arial;color:#333">
        ${photoHTML}
        <h1>${name}</h1>
        <p>${email} | ${phone}</p>
        <p>${address}</p><hr>
        <h3>Career Objective</h3><p>${objective}</p>
        <h3>Education</h3><p>${education}</p>
        <h3>Skills</h3><p>${skills}</p>
        <h3>Experience</h3><p>${experience}</p>
        <h3>Personal Details</h3><p>${personal}</p>
        <h3>Languages Known</h3><p>${languages}</p>
        <h3>Hobbies</h3><p>${hobbies}</p>
        </div>`;
    }

    document.getElementById("output").innerHTML =
        design + '<button onclick="window.print()">Download / Print Resume</button>';
});

const printStyle = document.createElement("style");
printStyle.innerHTML = `
@media print {
    body * { visibility: hidden; }
    #output, #output * { visibility: visible; }
    #output {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        box-shadow: none;
    }
    #output button { display: none; }
}`;
document.head.appendChild(printStyle);

function showSignup() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("signupPage").style.display = "block";
}

function showLogin() {
    document.getElementById("signupPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}

function signupUser() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all details!");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Account Created Successfully!");
    showLogin();
}

function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (
        email === localStorage.getItem("userEmail") &&
        password === localStorage.getItem("userPassword")
    ) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("signupPage").style.display = "none";
        document.querySelector(".navbar").style.display = "flex";
        document.querySelector(".welcome-section").style.display = "block";
        document.querySelector(".container").style.display = "block";
        document.getElementById("about").style.display = "block";
        document.getElementById("contact").style.display = "block";
        document.querySelector("footer").style.display = "block";
        alert("Login Successful!");
    } else {
        alert("Invalid Email or Password!");
    }
}

function logoutUser() {
    document.getElementById("loginPage").style.display = "block";
    document.getElementById("signupPage").style.display = "none";
    document.querySelector(".navbar").style.display = "none";
    document.querySelector(".welcome-section").style.display = "none";
    document.querySelector(".container").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.querySelector("footer").style.display = "none";
    document.getElementById("loginPassword").value = "";
    alert("You have logged out successfully!");
}
