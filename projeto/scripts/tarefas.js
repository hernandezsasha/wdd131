const formulario = document.querySelector("#form-tarefa");
const nomeTarefa = document.querySelector("#nome-tarefa");
const materia = document.querySelector("#materia");
const dataEntrega = document.querySelector("#data-entrega");
const listaPendentes = document.querySelector("#lista-pendentes");
const listaConcluidas = document.querySelector("#lista-concluidas");

let tarefas = [];
let tarefasConcluidas = [];

const tarefasSalvas = localStorage.getItem("tarefas");

if (tarefasSalvas) {
    tarefas = JSON.parse(tarefasSalvas);
}

const concluidasSalvas = localStorage.getItem("tarefasConcluidas");

if (concluidasSalvas) {
    tarefasConcluidas = JSON.parse(concluidasSalvas);
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const tarefa = {
        nome: nomeTarefa.value,
        materia: materia.value,
        data: dataEntrega.value
    };

    tarefas.push(tarefa);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    mostrarTarefas();
    formulario.reset();

});

function mostrarTarefas() {
    listaPendentes.innerHTML = "";

    tarefas.forEach(function (tarefa, indice) {
        listaPendentes.innerHTML += `
            <div>
                <p>${tarefa.nome} - ${tarefa.materia} - ${tarefa.data}</p>
                <button onclick="concluirTarefa(${indice})">Concluir</button>
            </div>
        `;
    });

    listaConcluidas.innerHTML = "";

    tarefasConcluidas.forEach(function (tarefa) {
        listaConcluidas.innerHTML += `
            <div>
                <p>${tarefa.nome} - ${tarefa.materia} - ${tarefa.data}</p>
            </div>
        `;
    });
}
mostrarTarefas();

function concluirTarefa(indice) {
    const tarefaConcluida = tarefas.splice(indice, 1)[0];

    tarefasConcluidas.push(tarefaConcluida);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    localStorage.setItem("tarefasConcluidas", JSON.stringify(tarefasConcluidas));

    mostrarTarefas();
}
