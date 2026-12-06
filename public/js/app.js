const currentPage =
window.location.pathname;

document.addEventListener(
"DOMContentLoaded",
initialize
);

async function initialize(){

    await loadUser();

    if(
        currentPage.includes(
            "dashboard"
        )
    ){
        loadDashboard();
    }

    if(
        currentPage.includes(
            "compatibility"
        )
    ){
        loadCompatibility();
    }

    if(
        currentPage.includes(
            "memories"
        )
    ){
        loadMemories();
    }

    if(
        currentPage.includes(
            "adventures"
        )
    ){
        loadAdventures();
    }

    if(
        currentPage.includes(
            "gifts"
        )
    ){
        loadGifts();
    }

    if(
        currentPage.includes(
            "profile"
        )
    ){
        loadProfile();
    }

    if(
        currentPage.includes(
            "settings"
        )
    ){
        loadSettings();
    }
}

async function loadUser(){

    const response =
    await fetch(
        "/api/user/me"
    );

    const user =
    await response.json();

    window.user = user;
}

async function loadDashboard(){

    const response =
    await fetch(
        "/api/dashboard"
    );

    const data =
    await response.json();

    console.log(data);
}

async function loadCompatibility(){

    const response =
    await fetch(
        "/api/compatibility"
    );

    const data =
    await response.json();

    console.log(data);
}

async function loadMemories(){

    const response =
    await fetch(
        "/api/memories"
    );

    const data =
    await response.json();

    console.log(data);
}

async function loadAdventures(){

    const response =
    await fetch(
        "/api/adventures"
    );

    const data =
    await response.json();

    console.log(data);
}

async function loadGifts(){

    const response =
    await fetch(
        "/api/gifts"
    );

    const data =
    await response.json();

    console.log(data);
}

async function loadProfile(){

    const response =
    await fetch(
        "/api/profile"
    );

    const profile =
    await response.json();

    console.log(profile);
}

async function loadSettings(){

    const response =
    await fetch(
        "/api/settings"
    );

    const settings =
    await response.json();

    console.log(settings);
}
