const formulario = document.querySelector("#form-cronograma");
const atividade = document.querySelector("#atividade");
const materia = document.querySelector("#materia-cronograma");
const diaSemana = document.querySelector("#dia-semana");
const horario = document.querySelector("#horario");

const visualizacao = document.querySelector("#visualizacao");
const filtroDia = document.querySelector("#filtro-dia");
const filtroDiaContainer = document.querySelector("#filtro-dia-container");
const listaCronograma = document.querySelector("#lista-cronograma");

const diasSemana = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
    "Domingo"
];

let atividades = [];
let indiceEdicao = null;

const atividadesSalvas = localStorage.getItem("cronograma");

if (atividadesSalvas) {
    atividades = JSON.parse(atividadesSalvas);
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const atividadeAtualizada = {
        nome: atividade.value,
        materia: materia.value,
        dia: diaSemana.value,
        horario: horario.value
    };

    if (indiceEdicao !== null) {
        atividades[indiceEdicao] = atividadeAtualizada;
    } else {
        atividades.push(atividadeAtualizada);
    }

    localStorage.setItem("cronograma", JSON.stringify(atividades));

    indiceEdicao = null;

    formulario.reset();

    formulario.querySelector("button[type='submit']").textContent = "Adicionar atividade";

    mostrarCronograma();
});


function mostrarCronograma() {
    listaCronograma.innerHTML = "";

    diasSemana.forEach(function(dia) {

        if (visualizacao.value === "semanal" || filtroDia.value === dia) {

            const atividadesDoDia = atividades.filter(function(item) {
                return item.dia === dia;
            });

            if (atividadesDoDia.length > 0) {
                listaCronograma.innerHTML += `<h3>${dia}</h3>`;

                atividadesDoDia.forEach(function(item) {
                    const indice = atividades.indexOf(item);

                    listaCronograma.innerHTML += `
                        <div>
                            <p>${item.nome}</p>
                            <p>Matéria: ${item.materia}</p>
                            <p>Horário: ${item.horario}</p>
                            <button onclick="editarAtividade(${indice})">Editar</button>
                            <button onclick="excluirAtividade(${indice})">Excluir</button>
                        </div>
                    `;
                });
            }
        }
    });
}

visualizacao.addEventListener("change", function() {
    if (visualizacao.value === "diaria") {
        filtroDiaContainer.style.display = "block";
    } else {
        filtroDiaContainer.style.display = "none";
    }

    mostrarCronograma();

});

filtroDia.addEventListener("change", mostrarCronograma);


mostrarCronograma();

function editarAtividade(indice) {
    const item = atividades[indice];

    atividade.value = item.nome;
    materia.value = item.materia;
    diaSemana.value = item.dia;
    horario.value = item.horario;

    indiceEdicao = indice;

    formulario.querySelector("button[type='submit']").textContent = "Salvar alterações";
}

function excluirAtividade(indice) {
    atividades.splice(indice, 1);

    localStorage.setItem("cronograma", JSON.stringify(atividades));

    mostrarCronograma();
}

if (visualizacao.value === "diaria") {
    filtroDiaContainer.style.display = "block";
} else {
    filtroDiaContainer.style.display = "none";
}