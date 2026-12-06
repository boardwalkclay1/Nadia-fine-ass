const loginForm =
document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener(
        "submit",
        login
    );

}

async function login(e){

    e.preventDefault();

    const username =
    document.getElementById(
        "username"
    ).value;

    const password =
    document.getElementById(
        "password"
    ).value;

    const response =
    await fetch(
        "/api/auth/login",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                username,
                password
            })
        }
    );

    const data =
    await response.json();

    if(data.success){

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(
                data.user
            )
        );

        location.href =
        "/dashboard.html";
    }
}

function logout(){

    localStorage.clear();

    location.href =
    "/login.html";
}
