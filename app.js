let amigosInseridos = [];
let listaAmigos = document.getElementById('listaAmigos');

function adicionarAmigo() {
let nome = document.querySelector('input').value; // captura o valor digitado no campo.

    if (nome == '') { // verifica se foi digitado um nome.
        alert('Opa, aqui voce deve inserir seu nome!');
        return;
    }
    
    else {
        amigosInseridos.push(nome);// adiciona os nomes na lista
        limparCampo();
    }
    atualizarLista();// função 'atualizar lista'
    console.log(amigosInseridos);
    return nome;
}
function limparCampo() { //limpa o campo adicionar, apos clicar em adicionar.
    nome = document.querySelector('input');
    nome.value = '';
}
function atualizarLista() {// atualiza a lista de amigos.
    listaAmigos.innerHTML = '';
    amigosInseridos.forEach(amigo => {
        let item = document.createElement('li');
        item.textContent = amigo;
        listaAmigos.appendChild(item);// adiciona itens na lista.
    });
}
function sortearAmigo() {// executa a função de "sortear amigo".
    if (amigosInseridos.length === 0) {
       alert('Adicione os nomes dos amigos para realizar o sorteio.');
    return;
    
    }

let amigoSorteado = amigosInseridos[Math.floor(Math.random() * amigosInseridos.length)]; // Realiza o sorteio do amigo da lista.
    resultado.innerHTML = `O amigo sorteado é: <strong>${amigoSorteado}</strong>`;
    return amigoSorteado;

function limparLista() {
    amigosInseridos() = [];
    atualizarLista();
    resultado.innerHTML = '';

    }
}
