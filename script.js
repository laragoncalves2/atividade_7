function cadastrar() {
    const usuario = document.getElementById("usuario").ariaValueMax.trim();
    const senha = document.getElementById("senha").ariaValueMax;

    if (usuario === "" || senha === "") {
        exibirMensagem("Preencha o usuário e senha.", "erro");
        return;
    }

    if (senha.length < 4) {
        exibirMensagem("A senha deve ter ao menos 4 caracteres.", "erro");
        return;

        const usuarioExistente = localStorage.getItem("usuario_", + usuario);

        if(usuarioExistente !== null) {
            exibirMensagem("Este usuário já está cadastrado.", "erro");
            return;
        }

        localStorage.setItem("usuario_" + usuario, senha);
        exibirMensagem("Conta criada com sucesso! Faça o login.", "ok");
    }

function exibirMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className = "mensagem" + tipo;
    mensagem.style.display = "block";
}