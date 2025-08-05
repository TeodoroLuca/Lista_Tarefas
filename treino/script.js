function entrar() {
    const nomeInput = document.getElementById('nome-usuario');
    const nome = nomeInput.value.trim();

    if (nome === '') {
        alert('Por favor, digite seu nome!');
        return;
    }

    document.getElementById('boas-vindas').textContent = `Bem-vindo(a), ${nome}!`;
    document.getElementById('tela-login').style.display = 'none';
    document.getElementById('app').style.display = 'block';
}

function adicionarTarefa() {
    const input = document.getElementById('nova-tarefa');
    const texto = input.value.trim();

    if (texto === '') {
        alert('Digite uma tarefa!');
        return;
    }

    const li = document.createElement('li');
    li.textContent = texto;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'X';
    botaoRemover.onclick = () => li.remove();

    li.appendChild(botaoRemover);

    document.getElementById('lista-tarefas').appendChild(li);
    input.value = '';
}
