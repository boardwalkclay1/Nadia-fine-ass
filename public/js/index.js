document.addEventListener(
    "DOMContentLoaded",
    initializePage
);

function initializePage(){

    buildFloatingHearts();

    animateCards();

    setupSmoothScroll();

    rotateFeatureHighlights();

    setupLoveConnectionBanner();

}

function buildFloatingHearts(){

    const container =
    document.createElement("div");

    container.className =
    "floating-hearts";

    document.body.appendChild(
        container
    );

    for(let i = 0; i < 12; i++){

        const heart =
        document.createElement(
            "span"
        );

        heart.innerHTML = "♥";

        heart.style.left =
        Math.random() * 100 + "%";

        heart.style.animationDelay =
        Math.random() * 15 + "s";

        heart.style.animationDuration =
        12 + Math.random() * 10 + "s";

        container.appendChild(
            heart
        );
    }
}

function animateCards(){

    const cards =
    document.querySelectorAll(
        ".card"
    );

    cards.forEach(
        (card,index)=>{

            card.style.opacity = "0";

            card.style.transform =
            "translateY(40px)";

            setTimeout(()=>{

                card.style.transition =
                ".6s ease";

                card.style.opacity =
                "1";

                card.style.transform =
                "translateY(0px)";

            },

            index * 100);

        }
    );
}

function setupSmoothScroll(){

    document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link=>{

        link.addEventListener(
            "click",
            function(e){

                const target =
                document.querySelector(
                    this.getAttribute(
                        "href"
                    )
                );

                if(!target) return;

                e.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }
        );

    });
}

function rotateFeatureHighlights(){

    const messages = [

        "Remember the little things.",
        "Plan your next adventure.",
        "Learn something new about each other.",
        "Capture moments worth keeping.",
        "Build your future together."

    ];

    let index = 0;

    const heroText =
    document.querySelector(
        ".hero p"
    );

    if(!heroText) return;

    setInterval(()=>{

        index++;

        if(
            index >= messages.length
        ){
            index = 0;
        }

        heroText.setAttribute(
            "data-highlight",
            messages[index]
        );

    },5000);

}

function setupLoveConnectionBanner(){

    const hero =
    document.querySelector(
        ".hero"
    );

    if(!hero) return;

    const banner =
    document.createElement(
        "div"
    );

    banner.className =
    "love-banner";

    banner.innerHTML = `

        <strong>
            Our Love Connection
        </strong>

        <span>

            Connect • Learn • Remember • Grow

        </span>

    `;

    hero.appendChild(
        banner
    );

}

window.addEventListener(
    "scroll",
    ()=>{

        const scrolled =
        window.scrollY;

        const logo =
        document.querySelector(
            ".hero-logo"
        );

        if(!logo) return;

        logo.style.transform =
        `translateY(${scrolled * .08}px)`;

    }
);

console.log(
    "Nadia Loaded"
);
