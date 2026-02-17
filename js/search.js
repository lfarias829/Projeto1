// search.js
document.addEventListener('page:init', function (e) {
    if (e.detail.page.name === 'search') {
        initializeSearchPage();
    }
});

function initializeSearchPage() {
    // Carregar produtos do localStorage
    const produtos = JSON.parse(localStorage.getItem('produtos')) || [];
    
    // Evento de busca em tempo real
    $('#searchInput').on('input', function() {
        const termo = $(this).val().toLowerCase();
        filtrarProdutos(termo);
    });

    // Evento para filtros
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        const filtro = $(this).text().toLowerCase();
        aplicarFiltro(filtro);
    });

    function filtrarProdutos(termo) {
        if (termo.length === 0) {
            $('#searchResults').empty();
            $('#emptySearch').removeClass('display-none');
            return;
        }

        const resultados = produtos.filter(produto => 
            produto.nome.toLowerCase().includes(termo) ||
            produto.descricao.toLowerCase().includes(termo)
        );

        exibirResultados(resultados);
    }

    function aplicarFiltro(filtro) {
        let resultadosFiltrados = produtos;
        
        if (filtro !== 'todos') {
            resultadosFiltrados = produtos.filter(produto => 
                produto.categoria.toLowerCase() === filtro
            );
        }

        exibirResultados(resultadosFiltrados);
    }

    function exibirResultados(resultados) {
        $('#searchResults').empty();
        
        if (resultados.length === 0) {
            $('#emptySearch').removeClass('display-none');
            return;
        }

        $('#emptySearch').addClass('display-none');

        resultados.forEach(produto => {
            const produtoHTML = `
                <div class="item-card">
                    <a data-id="${produto.id}" href="#" class="item">
                        <div class="img-container">
                            <img src="${produto.imagem}"> 
                        </div>
                        <div class="nome-rating">
                            <span class="color-gray">${produto.nome}</span>
                            <span class="margin-right">
                                <i class="mdi mdi-star"></i>
                                ${produto.rating}
                            </span>
                        </div>
                        <div class="price">${produto.preco_promocional.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</div>
                    </a>
                </div>
            `;

            $('#searchResults').append(produtoHTML);
        });

        // Evento de clique nos produtos
        $('.item').on('click', function () {
            var id = $(this).attr('data-id');
            localStorage.setItem('detalhe', id);
            app.views.main.router.navigate('/detalhes/');
        });
    }
}