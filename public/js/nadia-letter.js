document.addEventListener(
    "DOMContentLoaded",
    initializeLetterPage
);

function initializeLetterPage(){

    buildFloatingHearts();

    buildFutureSections();

    setupDashboardPreview();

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

    const hearts = [

        "♥",
        "❤",
        "💕",
        "💜",
        "♡"

    ];

    for(let i = 0; i < 25; i++){

        const heart =
        document.createElement(
            "span"
        );

        heart.innerHTML =

        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];

        heart.style.left =

        Math.random() * 100 + "%";

        heart.style.animationDelay =

        Math.random() * 20 + "s";

        heart.style.animationDuration =

        10 +
        Math.random() * 20 +
        "s";

        container.appendChild(
            heart
        );

    }

}

function setupDashboardPreview(){

    const dashboardLinks =

    document.querySelectorAll(
        ".nadia-dashboard-link"
    );

    dashboardLinks.forEach(
        link=>{

            link.addEventListener(
                "click",

                e=>{

                    e.preventDefault();

                    alert(

`Nadia Dashboard

Coming Soon 💜

This will become your personal control center.

You will be able to monitor application activity, user growth, feature performance, purchases, revenue metrics, future projects, user feedback, development requests, and platform statistics.

More information will be added as development continues.`

                    );

                }

            );

        }

    );

}

function buildFutureSections(){

    const container =

    document.createElement(
        "section"
    );

    container.className =
    "form-card";

    container.innerHTML = `

    <h2>

        Future Opportunities

    </h2>

    <br>

    <details>

        <summary>

            💜 Nadia Dashboard

        </summary>

        <br>

        <p>

            The Nadia Dashboard is being built as a dedicated command center.

            The goal is to provide one place where every major aspect of the application can be reviewed.

            This includes platform growth,
            future feature requests,
            analytics,
            account activity,
            platform statistics,
            business opportunities,
            development ideas,
            and future expansion plans.

            As Nadia evolves,
            this dashboard will evolve with it.

        </p>

        <br>

        <a
        href="#"
        class="primary-btn nadia-dashboard-link">

            Coming Soon

        </a>

    </details>

    <br>

    <details>

        <summary>

            💰 Future Revenue Opportunities

        </summary>

        <br>

        <p>

            Nadia has the potential to grow into more than a relationship application.

            Future opportunities could include optional premium tools,
            custom experiences,
            planning services,
            digital products,
            memberships,
            media services,
            personalized AI experiences,
            and other platform features.

            No business model has been finalized.

            Future revenue opportunities would be evaluated,
            designed,
            and implemented carefully before launch.

        </p>

    </details>

    <br>

    <details>

        <summary>

            🚀 Platform Expansion

        </summary>

        <br>

        <p>

            Today Nadia focuses on communication,
            memories,
            adventures,
            preferences,
            and personal connection.

            Tomorrow it could become much larger.

            New applications,
            communities,
            scheduling tools,
            lifestyle services,
            enterprise solutions,
            AI integrations,
            educational experiences,
            and business platforms can all grow from this foundation.

        </p>

    </details>

    <br>

    <details>

        <summary>

            🎨 Your Influence

        </summary>

        <br>

        <p>

            Most people use software built entirely by strangers.

            Very few people get the opportunity to actively shape software while it is being developed.

            New ideas,
            page designs,
            workflows,
            features,
            color schemes,
            branding decisions,
            and future platform goals can all be influenced by your feedback.

            Nothing about Nadia is permanently fixed.

            It is designed to grow.

        </p>

    </details>

    <br>

    <details>

        <summary>

            🏗 Long Term Vision

        </summary>

        <br>

        <p>

            The long-term goal is continuous improvement.

            The application can become a personal platform,
            a life organizer,
            a relationship tool,
            a communication hub,
            a planning system,
            a media platform,
            or something completely different.

            The future direction can adapt over time as new opportunities appear.

        </p>

    </details>

    `;

    document.body.appendChild(
        container
    );

}
