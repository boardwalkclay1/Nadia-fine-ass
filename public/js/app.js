document.addEventListener(
    "DOMContentLoaded",
    init
);

async function init(){

    buildNav();

    updateUserDisplay();

    loadPageData();
}

function buildNav(){

    const nav =
    document.getElementById(
        "mainNav"
    );

    if(!nav) return;

    nav.innerHTML = `

    <nav>

        <a href="/dashboard.html">Home</a>

        <a href="/calendar.html">
            Calendar
        </a>

        <a href="/messages.html">
            Messages
        </a>

        <a href="/questions.html">
            Questions
        </a>

        <a href="/profile.html">
            Profile
        </a>

        <button onclick="logout()">
            Logout
        </button>

    </nav>

    `;
}

function updateUserDisplay(){

    const user =
    JSON.parse(
        localStorage.getItem(
            "user"
        )
    );

    if(!user) return;

    const welcome =
    document.getElementById(
        "welcomeName"
    );

    if(welcome){

        welcome.textContent =
        `Welcome ${user.display_name}`;

    }
}

async function loadPageData(){

    const page =
    location.pathname;

    if(
        page.includes(
            "memories"
        )
    ){
        await loadMemories();
    }

    if(
        page.includes(
            "gifts"
        )
    ){
        await loadGifts();
    }

    if(
        page.includes(
            "profile"
        )
    ){
        await loadProfile();
    }

    if(
        page.includes(
            "adventures"
        )
    ){
        await loadBucketList();
    }
}
