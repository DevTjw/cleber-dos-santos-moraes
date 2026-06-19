// ===============================
// BOTÃO DE TEMA (DARK / LIGHT)
// ===============================

// Seleciona o botão de alternar tema
const themeBtn = document.getElementById("themeBtn");

// Adiciona evento de clique no botão
themeBtn.addEventListener("click", () => {

    // Alterna a classe "dark" no body (ativa/desativa modo escuro)
    document.body.classList.toggle("dark");

    // Verifica se o modo escuro está ativo
    if (document.body.classList.contains("dark")) {
        // Se estiver no dark mode, mostra ícone de sol
        themeBtn.innerHTML = "☀️";
    } else {
        // Caso contrário, mostra ícone de lua
        themeBtn.innerHTML = "🌙";
    }
});


// ===============================
// MENU MOBILE
// ===============================

// Seleciona botão do menu mobile
const mobileBtn = document.getElementById("mobileBtn");

// Seleciona o menu
const menu = document.querySelector(".menu");

// Evento de clique para abrir/fechar menu mobile
mobileBtn.addEventListener("click", () => {

    // Alterna a classe "active" no menu (abre/fecha)
    menu.classList.toggle("active");
});


// Fecha o menu ao clicar em qualquer link interno
document.querySelectorAll(".menu a")
.forEach(link => {

    link.addEventListener("click", () => {

        // Remove a classe active (fecha menu)
        menu.classList.remove("active");
    });

});


// ===============================
// FORMULÁRIO DE CONTATO
// ===============================

// Seleciona o formulário
const form = document.getElementById("formContato");

// Evento de envio do formulário
form.addEventListener("submit", (e) => {

    // Impede o envio padrão (recarregar página)
    e.preventDefault();

    // Pega valores dos campos e remove espaços extras
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Validação: verifica se algum campo está vazio
    if (
        nome === "" ||
        email === "" ||
        mensagem === ""
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    // Expressão regular para validar e-mail
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validação de formato de e-mail
    if (!regex.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    // Mostra mensagem de sucesso na tela
    document.getElementById("mensagemSucesso").innerHTML =
        "✅ Mensagem enviada com sucesso!";

    // Limpa o formulário
    form.reset();
});