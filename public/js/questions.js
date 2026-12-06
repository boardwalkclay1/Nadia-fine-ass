loadQuestions();

async function loadQuestions(){

    const response =
    await fetch(
        "/api/questions"
    );

    const questions =
    await response.json();

    const feed =
    document.getElementById(
        "questionFeed"
    );

    if(!feed) return;

    feed.innerHTML = "";

    questions.forEach(question=>{

        const card =
        document.createElement("div");

        card.className =
        "question-card";

        card.innerHTML = `
            <h4>
                ${question.question_text}
            </h4>

            <p>
                ${question.category}
            </p>
        `;

        feed.append(card);

    });
}

document
.getElementById("questionForm")
?.addEventListener(
"submit",
createQuestion
);

async function createQuestion(e){

    e.preventDefault();

    await fetch(
        "/api/questions",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                question:
                questionText.value,

                category:
                questionCategory.value
            })
        }
    );

    loadQuestions();
}
