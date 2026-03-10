let results = {"Чи вмре трамп в 2026": false, "Чи проживе новий лідер Ірану довше місяця": true, "Ціна на ssd перейде вище 1000 доларів за гігабайт": true,}

let my_bets = []
document.addEventListener("click", function (e) {
    let card = ""
    let question = ""
    let answer = ""
    if (e.target.classList.contains("btn-yes") || e.target.classList.contains("btn-no")) {
        card = e.target.closest(".card");
        question = card.querySelector("h3").textContent.trim();
        answer = e.target.classList.contains("btn-yes") ? "yes" : "no";
        console.log(question + " " + answer);
    }
    else
    {
        return
    }
    my_bets.append({"question": question, "answer": answer})
    console.log(my_bets)
    const tbody = document.querySelector("table tbody");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${question}</td>
        <td>${answer}</td>
        <td>Очікується</td>
    `;

    tbody.appendChild(row);
});
