function abrirModal() {
  document.getElementById('modal-filme').showModal();
}

// Fecha o modal e limpa o formulário
function fecharModal() {
  const modal = document.getElementById('modal-filme');
  modal.close();
  document.getElementById('form-filme').reset();
}

// Cria e insere um novo card
function adicionarCard(event) {
  event.preventDefault();

  const titulo        = document.getElementById('titulo').value.trim();
  const descricao     = document.getElementById('descricao').value.trim();
  const tituloResenha = document.getElementById('titulo-resenha').value.trim();
  const resenha       = document.getElementById('resenha').value.trim();

  const card = document.createElement('div');
  card.className = 'card card-novo';
  card.innerHTML = `
    <button class="btn-excluir" onclick="excluirCard(this)" title="Excluir">✕</button>
    <img src="img/movie-clapper.png" alt="Claquete de Filme" />
    <div class="movie-content">
      <h3>${titulo}</h3>
      <p>${descricao}</p>
    </div>
    <div class="movie-review">
      <h3>${tituloResenha}</h3>
      <p>${resenha}</p>
    </div>
  `;

  document.getElementById('movies-grid').appendChild(card);
  fecharModal();
}

function excluirCard(btn) {
  btn.closest('.card').remove();
}
