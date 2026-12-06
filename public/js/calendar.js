loadCalendar();

async function loadCalendar(){

    const response =
    await fetch("/api/events");

    const events =
    await response.json();

    renderCalendar(events);
}

function renderCalendar(events){

    const container =
    document.getElementById(
        "calendarContainer"
    );

    if(!container) return;

    container.innerHTML = "";

 
