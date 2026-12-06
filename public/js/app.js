document.addEventListener(
    "DOMContentLoaded",
    init
);

async function init(){

    setupSidebar();

    updateUserDisplay();

    await loadPageData();

}

function setupSidebar(){

    const menuButton =
    document.getElementById(
        "menuButton"
    );

    const sidebar =
    document.getElementById(
        "sidebar"
    );

    const overlay =
    document.getElementById(
        "menuOverlay"
    );

    if(
        !menuButton ||
        !sidebar ||
        !overlay
    ){
        return;
    }

    menuButton.addEventListener(
        "click",
        ()=>{

            sidebar.classList.toggle(
                "open"
            );

            overlay.classList.toggle(
                "open"
            );

        }
    );

    overlay.addEventListener(
        "click",
        ()=>{

            sidebar.classList.remove(
                "open"
            );

            overlay.classList.remove(
                "open"
            );

        }
    );

}

function updateUserDisplay(){

    const user =
    JSON.parse(
        localStorage.getItem(
            "user"
        ) || "{}"
    );

    const welcome =
    document.getElementById(
        "welcomeName"
    );

    if(
        welcome &&
        user.display_name
    ){

        welcome.textContent =
        `Welcome ${user.display_name}`;

    }

    const profileName =
    document.getElementById(
        "profileName"
    );

    if(
        profileName &&
        user.display_name
    ){

        profileName.textContent =
        user.display_name;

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

    if(
        page.includes(
            "compatibility"
        )
    ){
        await loadCompatibility();
    }

}

async function loadProfile(){

    try{

        const response =
        await fetch(
            "/api/profile"
        );

        const profile =
        await response.json();

        const name =
        document.getElementById(
            "profileName"
        );

        const bio =
        document.getElementById(
            "profileBio"
        );

        const image =
        document.getElementById(
            "profileImage"
        );

        if(
            name &&
            profile.display_name
        ){

            name.textContent =
            profile.display_name;

        }

        if(
            bio &&
            profile.bio
        ){

            bio.textContent =
            profile.bio;

        }

        if(
            image &&
            profile.avatar
        ){

            image.src =
            profile.avatar;

        }

    }catch(error){

        console.error(error);

    }

}

async function loadMemories(){

    try{

        const response =
        await fetch(
            "/api/memories"
        );

        const memories =
        await response.json();

        const feed =
        document.getElementById(
            "memoryFeed"
        );

        if(!feed) return;

        feed.innerHTML = "";

        memories.forEach(memory=>{

            feed.innerHTML += `

            <div class="card">

                <h3>
                    ${memory.title || "Memory"}
                </h3>

                <p>
                    ${memory.content || ""}
                </p>

            </div>

            `;

        });

    }catch(error){

        console.error(error);

    }

}

async function loadGifts(){

    try{

        const response =
        await fetch(
            "/api/gifts"
        );

        const gifts =
        await response.json();

        const giftList =
        document.getElementById(
            "giftList"
        );

        if(!giftList) return;

        giftList.innerHTML = "";

        gifts.forEach(item=>{

            giftList.innerHTML += `

            <div class="card">

                <h3>
                    ${item.item_name || item.item}
                </h3>

                <p>
                    ${item.notes || ""}
                </p>

            </div>

            `;

        });

    }catch(error){

        console.error(error);

    }

}

async function loadBucketList(){

    try{

        const response =
        await fetch(
            "/api/adventures"
        );

        const list =
        await response.json();

        const container =
        document.getElementById(
            "bucketList"
        );

        if(!container) return;

        container.innerHTML = "";

        list.forEach(item=>{

            container.innerHTML += `

            <div class="card">

                ${item.item || ""}

            </div>

            `;

        });

    }catch(error){

        console.error(error);

    }

}

async function loadCompatibility(){

    try{

        const response =
        await fetch(
            "/api/compatibility"
        );

        const data =
        await response.json();

        console.log(data);

    }catch(error){

        console.error(error);

    }

}
