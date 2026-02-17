console.log('📄 detalhes.js carregado');

document.addEventListener('page:init', function (e) {

  // GARANTIR QUE É A PÁGINA DE DETALHES
  if (e.target.dataset.name !== 'detalhes') return;

  console.log('🚀 page:init detalhes');

  // 1️⃣ RECUPERAR ID
  const id = Number(localStorage.getItem('produtoDetalhe'));
  console.log('ID recuperado:', id);

  if (!id) {
    app.dialog.alert('ID do produto não encontrado');
    return;
  }

  // 2️⃣ RECUPERAR PRODUTOS
  const produtos = JSON.parse(localStorage.getItem('produtos')) || [];
  console.log('Produtos:', produtos);

  const item = produtos.find(p => p.id === id);

  if (!item) {
    app.dialog.alert('Produto não encontrado');
    return;
  }

  console.log('✅ Produto encontrado:', item);

  // 3️⃣ ESCOPO DA PÁGINA
  const page = e.target;

  // 4️⃣ PREENCHER DADOS
  page.querySelector('#imagem-detalhe').src = item.imagem;
  page.querySelector('#nome-detalhe').textContent = item.nome;
  page.querySelector('#descricao-detalhe').textContent = item.descricao;

  page.querySelector('#preco-detalhe').textContent =
    item.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  page.querySelector('#precopromo-detalhe').textContent =
    item.preco_promocional.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // 5️⃣ TABELA DE DETALHES
  const tabela = page.querySelector('#tabdetalhes');
  tabela.innerHTML = '';

  item.detalhes.forEach(d => {
    tabela.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${d.caracteristica}</td>
        <td>${d.detalhes}</td>
      </tr>
    `);
  });

  // 6️⃣ CARRINHO
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

  function adicionarAoCarrinho(item, quantidade) {
    const existente = carrinho.find(c => c.item.id === item.id);

    if (existente) {
      existente.quantidade += quantidade;
      existente.total_item =
        existente.quantidade * item.preco_promocional;
    } else {
      carrinho.push({
        item,
        quantidade,
        total_item: quantidade * item.preco_promocional
      });
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
  }

  // 7️⃣ BOTÃO
  page.querySelector('.add-cart').addEventListener('click', function () {
    adicionarAoCarrinho(item, 1);

    atualizarContadorCarrinho();

    app.toast.create({
      text: `${item.nome} adicionado ao carrinho`,
      position: 'center',
      closeTimeout: 2000
    }).open();
  });

});
