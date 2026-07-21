// Elements
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const authBox = document.getElementById("authBox");
const dashboard = document.getElementById("dashboard");

const message = document.getElementById("message");

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// ---------------- Tabs ----------------

loginTab.onclick = () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    loginForm.style.display = "block";
    signupForm.style.display = "none";

    message.innerHTML = "";
};

signupTab.onclick = () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    loginForm.style.display = "none";
    signupForm.style.display = "block";

    message.innerHTML = "";
};

// ---------------- Signup ----------------

function signup(){

    const username = document.getElementById("signupUsername").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if(username==="" || password===""){
        message.innerHTML="Fill all fields";
        return;
    }

    localStorage.setItem(
        username,
        password
    );

    message.innerHTML="Account Created Successfully";

    signupForm.style.display="none";
    loginForm.style.display="block";

    loginTab.classList.add("active");
    signupTab.classList.remove("active");
}

// ---------------- Login ----------------

function login(){

    const username=document.getElementById("loginUsername").value.trim();

    const password=document.getElementById("loginPassword").value.trim();

    const saved=localStorage.getItem(username);

    if(saved===password){

        sessionStorage.setItem("login","true");
        sessionStorage.setItem("user",username);

        showDashboard();

    }else{

        message.innerHTML="Invalid Username or Password";

    }

}

// ---------------- Dashboard ----------------

function showDashboard(){

    authBox.style.display="none";

    dashboard.style.display="block";

    document.getElementById("userName").innerHTML=
    sessionStorage.getItem("user");

}

// ---------------- Session ----------------

if(sessionStorage.getItem("login")){

    showDashboard();

}

// ---------------- Logout ----------------

function logout(){

    sessionStorage.clear();

    location.reload();

}

// ---------------- Image Upload ----------------

imageInput.addEventListener("change",function(){

    const file=this.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(e){

        preview.src=e.target.result;

        preview.style.display="block";

    }

    reader.readAsDataURL(file);

});

// ---------------- Enhance ----------------

function enhanceImage(){

    if(preview.src==""){

        alert("Upload Image First");

        return;

    }

    const img=new Image();

    img.src=preview.src;

    img.onload=function(){

        canvas.width=img.width;

        canvas.height=img.height;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        // HD Effect
        ctx.filter=
        "brightness(115%) contrast(120%) saturate(140%)";

        ctx.drawImage(
            img,
            0,
            0,
            canvas.width,
            canvas.height
        );

        canvas.style.display="block";

        preview.style.display="none";

    }

}

// ---------------- Download ----------------

function downloadImage(){

    if(canvas.style.display=="none"){

        alert("Enhance image first");

        return;

    }

    const link=document.createElement("a");

    link.download="Enhanced_Image.png";

    link.href=canvas.toDataURL("image/png");

    link.click();

}
