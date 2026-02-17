// ================================
// INICIALIZAÇÃO DO FRAMEWORK7
// ================================
document.addEventListener('deviceready', onDeviceReady, false);

var app = new Framework7({
  el: '#app',
  name: 'LStory',
  id: 'br.com.curso.greentech',
  theme: 'auto',

  dialog: {
    buttonOk: 'Sim',
    buttonCancel: 'Cancelar',
  },

  routes: [
    {
      path: '/index/',
      url: 'index.html',
      on: {
        pageBeforeIn() {
          $("#menuPrincipal").show();
        },
        pageInit() {
          initSwipers();
          loadProducts();
          atualizarContadorCarrinho();
        }
      }
    },
    {
      path: '/search/',
      url: 'search.html',
      on: {
        pageBeforeIn() {
          $("#menuPrincipal").show();
        }
      }
    },
    {
      path: '/favorites/',
      url: 'favorites.html',
      on: {
        pageBeforeIn() {
          $("#menuPrincipal").show();
        }
      }
    },
    {
      path: '/profile/',
      url: 'profile.html',
      on: {
        pageBeforeIn() {
          $("#menuPrincipal").show();
        }
      }
    },
{
  path: '/detalhes/',
  url: 'detalhes.html',
  on: {
    pageBeforeIn() {
      $("#menuPrincipal").hide();
    },
  }
},

    {
      path: '/carrinho/',
      url: 'carrinho.html',
      on: {
        pageBeforeIn() {
          $("#menuPrincipal").hide();
        }
      }
    }
  ]
});

// ================================
// VIEW PRINCIPAL
// ================================
var mainView = app.views.create('.view-main', {
  url: '/index/'
});

// ================================
// MENU ATIVO
// ================================
app.on('routeChange', function (route) {
  document.querySelectorAll('.tab-link').forEach(link => {
    link.classList.remove('active');
  });

  const activeLink = document.querySelector(`.tab-link[href="${route.url}"]`);
  if (activeLink) activeLink.classList.add('active');
});

// ================================
// SWIPERS
// ================================
function initSwipers() {
  new Swiper(".mySwiper", {
    slidesPerView: 1,
    loop: true,
    autoplay: { delay: 3000 },
  });

  new Swiper(".categorias", {
    slidesPerView: 3,
    spaceBetween: 10,
    breakpoints: {
      640: { slidesPerView: 6 },
      992: { slidesPerView: 8 }
    }
  });
}

// ================================
// PRODUTOS
// ================================
function loadProducts() {
  fetch('backend.json')
    .then(res => res.json())
    .then(data => {
      localStorage.setItem('produtos', JSON.stringify(data));

      // RENDERIZA NA HOME
      renderizarProdutos(data);
    })
    .catch(err => console.error(err));
}

function renderizarProdutos(produtos) {
  const container = document.getElementById('produtos');
  if (!container) return;

  container.innerHTML = '';

  produtos.forEach(produto => {
    container.innerHTML += `
      <div class="item-card">
        <a href="/detalhes/" data-id="${produto.id}" class="item produto-link">
          <div class="img-container">
            <img src="${produto.imagem}">
          </div>
          <div class="nome-rating">
            <span class="color-gray">${produto.nome}</span>
            <span>
              <i class="mdi mdi-star"></i> ${produto.rating}
            </span>
          </div>
          <div class="price">
            ${produto.preco_promocional.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
          </div>
        </a>
      </div>
    `;
  });

  document.querySelectorAll('.produto-link').forEach(el => {
    el.addEventListener('click', () => {
      localStorage.setItem('produtoDetalhe', el.dataset.id);
    });
  });
}

// ================================
// CARRINHO
// ================================
function atualizarContadorCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  document.querySelectorAll('.btn-cart').forEach(btn => {
    btn.setAttribute('data-count', carrinho.length);
  });
}

// ================================
// ANDROID BACK BUTTON
// ================================
function onDeviceReady() {
  document.addEventListener("backbutton", function (e) {
    if (mainView.router.currentRoute.path === '/index/') {
      e.preventDefault();
      app.dialog.confirm('Deseja sair do aplicativo?', 'Sair', () => {
        navigator.app.exitApp();
      });
    } else {
      e.preventDefault();
      mainView.router.back();
    }
  }, false);
}
