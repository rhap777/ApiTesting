document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("cardsContainer");
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");

    let allTodos = [];

    async function loadTodos() {

        try {

            const res = await fetch("https://jsonplaceholder.typicode.com/todos");
            const data = await res.json();

            allTodos = data.slice(0, 20);

            loading.style.display = "none";

            renderTasks(allTodos);

        } catch (err) {
            loading.style.display = "none";
            error.textContent = "Failed to load tasks";
        }
    }

    function renderTasks(tasks) {

        container.innerHTML = "";

        tasks.forEach(todo => {

            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <h3>📌 ${todo.title}</h3>
                <p>ID: ${todo.id}</p>
                <p>User: ${todo.userId}</p>
                <p class="${todo.completed ? "doneText" : "pendingText"}">
                    ${todo.completed ? "Completed" : "Pending"}
                </p>
            `;

            container.appendChild(card);
        });
    }

    window.filterTasks = function(type) {

        if (type === "all") {
            renderTasks(allTodos);
        }

        if (type === "completed") {
            renderTasks(allTodos.filter(t => t.completed));
        }

        if (type === "pending") {
            renderTasks(allTodos.filter(t => !t.completed));
        }
    }

    loadTodos();
});