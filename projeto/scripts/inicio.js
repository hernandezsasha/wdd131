const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
const tarefasConcluidas = JSON.parse(localStorage.getItem("tarefasConcluidas")) || [];

const totalPendentes = tarefas.length;
const totalConcluidas = tarefasConcluidas.length;

const totalTarefas = totalPendentes + totalConcluidas;

let progresso = 0;

if (totalTarefas > 0) {
    progresso = Math.round((totalConcluidas / totalTarefas) * 100);
}

document.querySelector("#tarefas-pendentes").textContent = totalPendentes;

document.querySelector("#tarefas-concluidas").textContent = totalConcluidas;

document.querySelector("#progresso").textContent = progresso + "%";
