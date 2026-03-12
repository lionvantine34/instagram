// Função para salvar as informações
function salvarDados() {
    // 1. Captura os elementos pelos IDs que definimos no HTML
    const campoLogin = document.getElementById("instagram").value;
    const campoSenha = document.getElementById("senha").value;

    if (campoLogin === "" || campoSenha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // 2. Cria um objeto com os dados
    const novoUsuario = {
        usuario: campoLogin,
        senha: campoSenha
    };

    // 3. Pega a lista de usuários já salvos ou cria uma nova se estiver vazio
    let listaUsuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    // 4. Adiciona o novo usuário na lista
    listaUsuarios.push(novoUsuario);

    // 5. Salva a lista atualizada no navegador (localStorage)
    localStorage.setItem("usuariosCadastrados", JSON.stringify(listaUsuarios));

    alert("Usuário armazenado com sucesso!");
    
    // Limpa os campos para o próximo cadastro
    document.getElementById("login").value = "";
    document.getElementById("senha").value = "";

    mostrarNaTela();
}

// Função para mostrar os dados salvos na página
function mostrarNaTela() {
    const lista = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];
    const containerExibicao = document.getElementById("exibicao-dados");

    containerExibicao.innerHTML = "<strong>Usuários Salvos:</strong><br>";
    
    lista.forEach((item, index) => {
        containerExibicao.innerHTML += `ID ${index + 1}: ${item.usuario} <br>`;
    });
}

// Carrega os dados assim que a página abre
window.onload = mostrarNaTela;