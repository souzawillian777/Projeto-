// script.js

const botao = document.getElementById("botaoTema");

const body = document.body;

const titulo = document.getElementById("titulo");

const descricao = document.getElementById("descricao");

const formulario = document.querySelector(".formulario");

const mensagem = document.getElementById("mensagemSucesso");

// ALTERAR TEMA

botao.addEventListener("click", function() {

    body.classList.toggle("light-mode");

    if (titulo.innerText === "Desenvolvedor Frontend") {

        titulo.innerText = "Desenvolvedor Full Stack";

        descricao.innerText =
            "Construindo aplicações modernas, responsivas e profissionais com tecnologias web.";

        botao.innerText = "Modo Escuro";

    } else {

        titulo.innerText = "Desenvolvedor Frontend";

        descricao.innerText =
            "Criando interfaces modernas, responsivas e profissionais utilizando HTML, CSS e JavaScript.";

        botao.innerText = "Alterar Tema";

    }

});

// FORMULÁRIO

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    mensagem.innerText = "✅ Mensagem enviada com sucesso!";

    mensagem.style.color = "#38bdf8";

    formulario.reset();

    setTimeout(() => {

        mensagem.innerText = "";

    }, 4000);

});

// ANIMAÇÃO AO ROLAR

const elementos = document.querySelectorAll(".card, .skill, .sobre-box");

window.addEventListener("scroll", () => {

    elementos.forEach((elemento) => {

        const topo = elemento.getBoundingClientRect().top;

        if (topo < window.innerHeight - 100) {

            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0)";

        }

    });

});

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(40px)";
    elemento.style.transition = "0.8s";

});