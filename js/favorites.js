// favorites.js
document.addEventListener('page:init', function (e) {
    if (e.detail.page.name === 'favorites') {
        initializeFavoritesPage();
    }
});

function initializeFavoritesPage() {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    
    if (favoritos.length > 0) {
        renderizarFavoritos(favoritos);
    } else {
        mostrarFavoritosVazios();
    }

    // Evento para limpar favoritos
    $('#limparFavoritos').on('click', function() {
        app.dialog.confirm('Tem certeza que quer limpar todos os favoritos?', 'Limpar Favoritos', function() {
            localStorage.removeItem('favoritos');
            mostrarFavoritosVazios();
        });
    });

    function renderizarFavoritos(favoritos) {
        $('#listaFavoritos').empty();
        $('#emptyFavorites').hide();

        favoritos.forEach((produto, index) => {
            const favoritoHTML = `
                <div class="item-carrinho">
                    <div class="area-img">
                       <img src="${produto.imagem}">
                    </div>
                    <div class="area-details">
                        <div class="sup">
                            <span class="name-prod">${produto.nome}</span>
                            <a data-index="${index}" class="delete-item" href="#">
                                <i class="mdi mdi-close"></i>
                            </a>
                        </div>    
                        <div class="middle">
                            <span>${produto.principal_caracteristica}</span>
                        </div>    
                        <div class="preco-quantidade">
                            <span>${produto.preco_promocional.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</span>
                            <button class="add-cart" style="padding: 8px 15px; font-size: 14px;">Comprar</button>
                        </div>
                    </div>
                </div>
            `;

            $('#listaFavoritos').append(favoritoHTML);
        });

        // Evento para remover item individual
        $('.delete-item').on('click', function() {
            const index = $(this).data('index');
            removerFavorito(index);
        });
    }

    function removerFavorito(index) {
        const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
        favoritos.splice(index, 1);
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
        app.views.main.router.refreshPage();
    }

    function mostrarFavoritosVazios() {
        $('#listaFavoritos').empty();
        $('#emptyFavorites').show();
    }
}