/* =====================================================
   Validação do formulário de contato
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-contato");
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoMensagem = document.getElementById("mensagem");

    form.addEventListener("submit", function (evento) {

        // Evita que a página recarregue antes de validar os dados.
        evento.preventDefault();

        let formularioValido = true;

        // Limpa os erros da tentativa anterior.
        limparErros();

        // Verifica se os campos obrigatórios foram preenchidos.
        if (campoNome.value.trim() === "") {
            mostrarErro("erro-nome", "O campo Nome Completo é obrigatório.");
            campoNome.style.borderColor = "#ef4444";
            formularioValido = false;
        }

        if (campoMensagem.value.trim() === "") {
            mostrarErro("erro-mensagem", "O campo Mensagem é obrigatório.");
            campoMensagem.style.borderColor = "#ef4444";
            formularioValido = false;
        }

        // Também verifica se o e-mail foi digitado no formato correto.
        if (campoEmail.value.trim() === "") {
            mostrarErro("erro-email", "O campo E-mail é obrigatório.");
            campoEmail.style.borderColor = "#ef4444";
            formularioValido = false;
        } else if (!validarFormatoEmail(campoEmail.value.trim())) {
            mostrarErro("erro-email", "Por favor, insira um e-mail válido.");
            campoEmail.style.borderColor = "#ef4444";
            formularioValido = false;
        }

        // Se estiver tudo certo, mostra a mensagem de sucesso e limpa o formulário.
        if (formularioValido) {
            criarModalSucesso();
            form.reset();

            campoNome.style.borderColor = "";
            campoEmail.style.borderColor = "";
            campoMensagem.style.borderColor = "";
        }
    });

    // Usa uma expressão regular (Regex) para verificar o formato do e-mail.
    function validarFormatoEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function mostrarErro(idElemento, mensagem) {
        const elementoErro = document.getElementById(idElemento);

        if (elementoErro) {
            elementoErro.innerText = mensagem;
            elementoErro.style.display = "block";
            elementoErro.style.marginTop = "5px";
        }
    }

    // Esconde todas as mensagens de erro antes de validar novamente.
    function limparErros() {
        document.querySelectorAll("[id^='erro-']").forEach(function (erro) {
            erro.style.display = "none";
        });
    }

    // Cria uma janela de confirmação quando o formulário é enviado.
    function criarModalSucesso() {

        const modalContainer = document.createElement("div");

        modalContainer.style.position = "fixed";
        modalContainer.style.top = "0";
        modalContainer.style.left = "0";
        modalContainer.style.width = "100%";
        modalContainer.style.height = "100%";
        modalContainer.style.backgroundColor = "rgba(15, 23, 42, 0.6)";
        modalContainer.style.display = "flex";
        modalContainer.style.alignItems = "center";
        modalContainer.style.justifyContent = "center";
        modalContainer.style.zIndex = "2000";

        const modalContent = document.createElement("div");
        modalContent.style.backgroundColor = "#ffffff";
        modalContent.style.padding = "30px";
        modalContent.style.borderRadius = "12px";
        modalContent.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1)";
        modalContent.style.textAlign = "center";
        modalContent.style.maxWidth = "400px";
        modalContent.style.width = "90%";

        const titulo = document.createElement("h3");
        titulo.innerText = "Sucesso!";
        titulo.style.color = "#10b981";

        const texto = document.createElement("p");
        texto.innerText = "Mensagem enviada com sucesso!";

        const botaoFechar = document.createElement("button");
        botaoFechar.innerText = "OK";

        botaoFechar.addEventListener("click", function () {
            document.body.removeChild(modalContainer);
        });

        modalContent.append(titulo, texto, botaoFechar);
        modalContainer.appendChild(modalContent);
        document.body.appendChild(modalContainer);
    }

});

