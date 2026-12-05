const botaoMenu = document.querySelector("#menu-button");
const menu = document.querySelector("#menu");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");

    const menuAberto = menu.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", menuAberto);
});

const ultimaModificacao = document.querySelector("#ultima-modificacao");

if (ultimaModificacao) {
    const data = new Date(document.lastModified);
    ultimaModificacao.textContent = data.toLocaleString("pt-BR");
}