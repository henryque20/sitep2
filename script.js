// Seleciona todos os cards e todos os botões de destaque
const cards = document.querySelectorAll('.card-produto');
const botoesCards = document.querySelectorAll('.btn-card-destaque');

// Seleciona os produtos e botões de categoria
const produtos = document.querySelectorAll('.produto');
const botoesCategoria = document.querySelectorAll('.btn-categoria');

// Remove o destaque de todos os produtos
function limparDestaques() {
  cards.forEach(function (card) {
    card.classList.remove('border-info');
    card.classList.remove('border-4');
  });

  botoesCards.forEach(function (botao) {
    botao.textContent = '⭐ Destacar';
    botao.classList.remove('btn-info');
    botao.classList.remove('text-dark');
    botao.classList.add('btn-primary');
  });

}

// Alterna o destaque no card escolhido
function destacarProduto(card, botao) {
  const jaEstavaDestacado = card.classList.contains('border-info');

  limparDestaques();

  if (jaEstavaDestacado) {
    return;
  }

  card.classList.toggle('border-info');
  card.classList.toggle('border-4');

  botao.textContent = '✅ Em destaque!';
  botao.classList.remove('btn-primary');
  botao.classList.add('btn-info');
  botao.classList.add('text-dark');

}

// Adiciona o listener de clique nos botões de todos os cards
botoesCards.forEach(function (botao) {
  botao.addEventListener('click', function () {
    const idCard = botao.getAttribute('data-card');
    const cardEscolhido = document.getElementById(idCard);
    destacarProduto(cardEscolhido, botao);
  });
});

// Mostra somente os produtos da categoria escolhida
botoesCategoria.forEach(function (botao) {
  botao.addEventListener('click', function () {
    const categoriaEscolhida = botao.getAttribute('data-categoria');

    produtos.forEach(function (produto) {
      const categoriaProduto = produto.getAttribute('data-categoria');

      if (categoriaEscolhida === 'todos' || categoriaEscolhida === categoriaProduto) {
        produto.classList.remove('d-none');
      } else {
        produto.classList.add('d-none');
      }
    });

    botoesCategoria.forEach(function (botaoCategoria) {
      botaoCategoria.classList.remove('btn-info');
      botaoCategoria.classList.remove('text-dark');
      botaoCategoria.classList.add('btn-outline-info');
    });

    botao.classList.remove('btn-outline-info');
    botao.classList.add('btn-info');
    botao.classList.add('text-dark');
  });
});
