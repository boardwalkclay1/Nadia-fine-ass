import { api } from "./api.js";

document.addEventListener(
    "DOMContentLoaded",
    init
);

async function init(){

    buildNav();

    const page =
    location.pathname;

    try{

        if(
            page.includes("dashboard")
        ){
            await dashboard();
        }

        if(
            page.includes("profile")
        ){
            await profile();
        }

        if(
            page.includes("compatibility")
        ){
            await compatibility();
        }

        if(
            page.includes("memories")
        ){
            await memories();
        }

        if(
            page.includes("gifts")
        ){
            await gifts();
        }

        if(
            page.includes("adventures")
        ){
            await adventures();
        }

        if(
            page.includes("settings")
        ){
            await settings();
        }

    }catch(error){

        console.error(error);

    }
}

function buildNav(){

    const nav =
    document.getElementById(
        "mainNav"
    );

    if(!nav) return;

    nav.innerHTML = `
        <nav class="navbar">

            <a href="/dashboard.html">
                Home
            </a>

            <a href="/calendar.html">
                Our Time
            </a>

            <a href="/messages.html">
                Chat
            </a>

            <a href="/questions.html">
                Questions
            </a>

            <a href="/compatibility.html">
                Us
            </a>

            <a href="/memories.html">
                Moments
            </a>

            <a href="/adventures.html">
                Adventures
            </a>

            <a href="/gifts.html">
                Gifts
            </a>

            <a href="/profile.html">
                Profile
            </a>

        </nav>
    `;
}
