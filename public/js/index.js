document.addEventListener(
    "DOMContentLoaded",
    initializePage
);

function initializePage(){

    buildFloatingHearts();

    animateCards();

    setupSmoothScroll();

    rotateHeroMessages();

    setupLoveBanner();

    setupParallax();

    revealOnScroll();

}

function buildFloatingHearts(){

    const container =
    document.createElement(
        "div"
    );

    container.className =
    "floating-hearts";

    document.body.appendChild(
        container
    );

    const symbols = [

        "♥",
        "❤",
        "♡",
        "💕",
        "💜"

    ];

    for(let i = 0; i < 25; i++){

        const heart =
        document.createElement(
            "span"
        );

        heart.innerHTML =

        symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
        ];

        heart.style.left =

        Math.random() * 100 + "%";

        heart.style.fontSize =

        14 +
        Math.random() * 30 +
        "px";

        heart.style.animationDuration =

        12 +
        Math.random() * 15 +
        "s";

        heart.style.animationDelay =

        Math.random() * 10 +
        "s";

        heart.style.opacity =

        .05 +
        Math.random() * .25;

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

            card.style.opacity =
            "0";

            card.style.transform =
            "translateY(60px)";

            setTimeout(()=>{

                card.style.transition =
                ".8s ease";

                card.style.opacity =
                "1";

                card.style.transform =
                "translateY(0)";

            },

            index * 120);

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
            e=>{

                const href =

                link.getAttribute(
                    "href"
                );

                if(
                    href === "#"
                ) return;

                const target =

                document.querySelector(
                    href
                );

                if(!target)
                    return;

                e.preventDefault();

                target.scrollIntoView({

                    behavior:
                    "smooth"

                });

            }

        );

    });

}

function rotateHeroMessages(){

    const messages = [

        "Remember every little thing.",
        "Keep your favorite moments forever.",
        "Build your future together.",
        "Turn memories into stories.",
        "Love grows through connection.",
        "Plan your next adventure.",
        "Learn something new every day.",
        "Capture what matters most."

    ];

    const hero =

    document.querySelector(
        ".landing-subtitle"
    );

    if(!hero) return;

    let current = 0;

    setInterval(()=>{

        current++;

        if(
            current >=
            messages.length
        ){

            current = 0;

        }

        hero.style.opacity = "0";

        setTimeout(()=>{

            hero.textContent =

            messages[current];

            hero.style.opacity =
            "1";

        },

        400);

    },

    4500);

}

function setupLoveBanner(){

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

        <h3>

            Our Love Connection

        </h3>

        <p>

            Connect • Learn • Remember • Grow

        </p>

    `;

    hero.appendChild(
        banner
    );

}

function setupParallax(){

    const logo =

    document.querySelector(
        ".hero-logo"
    );

    const title =

    document.querySelector(
        ".landing-title"
    );

    if(
        !logo &&
        !title
    ) return;

    window.addEventListener(
        "scroll",

        ()=>{

            const y =

            window.scrollY;

            if(logo){

                logo.style.transform =

                `translateY(${
                    y * .08
                }px)
                scale(${
                    1 +
                    y *
                    .00015
                })`;

            }

            if(title){

                title.style.transform =

                `translateY(${
                    y * .04
                }px)`;

            }

        }

    );

}

function revealOnScroll(){

    const cards =

    document.querySelectorAll(
        ".card"
    );

    const observer =

    new IntersectionObserver(

        entries=>{

            entries.forEach(
                entry=>{

                    if(
                        entry.isIntersecting
                    ){

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },

        {
            threshold:.15
        }

    );

    cards.forEach(
        card=>observer.observe(
            card
        )
    );

}

console.clear();

console.log(

`💜 Nadia Loaded Successfully 💜`

);
