

function login(event) {
    event.preventDefault();

    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

  
    if (username === "masuk" && password === "uas12345") {

      
        sessionStorage.setItem("statusLogin", "berhasil");

      
        window.location.href = "dashboard.html";

    } else {
        alert("Username atau password salah!");
    }
}

function cekLogin() {

    const status = sessionStorage.getItem("statusLogin");

    if (status !== "berhasil") {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "login.html";
    }
}


function logout() {

  sessionStorage.removeItem("statusLogin");

    
    window.location.href = "index.html";
}
