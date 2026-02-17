
document.addEventListener('DOMContentLoaded', () => {

    // BUSCAR PRODUTOS DO BACKEND LOCAL
    fetch('backend.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar backend.json');
            }
            return response.json();
        })
        .then(data => {

            // SALVAR PRODUTOS NO LOCALSTORAGE
            localStorage.setItem('produtos', JSON.stringify(data));
            console.log('Produtos carregados:', data);

            // SIMULAR LOADING (Skeleton)
            setTimeout(() => {

                const produtosContainer = document.getElementById('produtos');

                // VERIFICA SE O CONTAINER EXISTE
                if (!produtosContainer) {
                    console.error('Elemento #produtos não encontrado no HTML');
                    return;
                }

                // LIMPAR SKELETON
                produtosContainer.innerHTML = '';

                // RENDERIZAR PRODUTOS
                data.forEach(produto => {

                    const preco = produto.preco_promocional
                        ? produto.preco_promocional.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })
                        : 'Preço indisponível';

                    const produtoHTML = `
                        <div class="item-card">
                            <a href="#" class="item" data-id="${produto.id}">
                                <div class="img-container">
                                    <img src="${produto.imagem}" alt="${produto.nome}">
                                </div>

                                <div class="nome-rating">
                                    <span class="color-gray">${produto.nome}</span>
                                    <span class="margin-right">
                                        <i class="mdi mdi-star"></i>
                                        ${produto.rating || 0}
                                    </span>
                                </div>

                                <div class="price">${preco}</div>
                            </a>
                        </div>
                    `;

                    produtosContainer.insertAdjacentHTML('beforeend', produtoHTML);
                });

                // EVENTO DE CLIQUE PARA DETALHES
                document.querySelectorAll('.item').forEach(item => {
                    item.addEventListener('click', e => {
                        e.preventDefault();
                        const id = item.getAttribute('data-id');

                        localStorage.setItem('produtoDetalhe', id);
                        
                        app.views.main.router.navigate('/detalhes/');

                    });
                });

            }, 1000);
        })
        .catch(error => {
            console.error('Erro ao carregar produtos:', error);
        });


    // CONTADOR DO CARRINHO
    setTimeout(() => {
        const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const btnCart = document.querySelector('.btn-cart');

        if (btnCart) {
            btnCart.setAttribute('data-count', carrinho.length);
        }
    }, 300);

});
