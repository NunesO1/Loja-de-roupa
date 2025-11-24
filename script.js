let carrinho = [];
let total = 0;

const produtos = document.querySelectorAll('.produto');
const modal = document.getElementById('modalProduto');
const modalImg = document.getElementById('modalImg');
const modalNome = document.getElementById('modalNome');
const modalDescricao = document.getElementById('modalDescricao');
const modalPreco = document.getElementById('modalPreco');
const btnComprarModal = document.getElementById('btnComprarModal');
const spanFechar = document.querySelector('.modal .fechar');
const listaCarrinho = document.getElementById('listaCarrinho');
const totalSpan = document.getElementById('total');
const cartCount = document.getElementById('cartCount');

// Adicionar ao carrinho
function adicionarCarrinho(nome, preco, img) {
    carrinho.push({ nome, preco, img });
    total += preco;
    atualizarCarrinho();
    animarCarrinho();
}

// Atualiza carrinho
function atualizarCarrinho() {
    listaCarrinho.innerHTML = '';
    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<img src="${item.img}" alt="${item.nome}"> ${item.nome} - R$ ${item.preco.toFixed(2)} <button onclick="removerItem(${index})">x</button>`;
        listaCarrinho.appendChild(li);
    });
    totalSpan.textContent = total.toFixed(2);
    cartCount.textContent = carrinho.length;
}

// Remover item
function removerItem(index) {
    total -= carrinho[index].preco;
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Finalizar compra
function finalizarCompra() {
    if(carrinho.length === 0){
        alert("Seu carrinho está vazio!");
        return;
    }
    alert(`Compra finalizada! Total: R$ ${total.toFixed(2)}`);
    carrinho = [];
    total = 0;
    atualizarCarrinho();
}

// Modal
produtos.forEach(produto => {
    produto.addEventListener('click', () => {
        modal.style.display = 'block';
        modalImg.src = produto.dataset.img;
        modalNome.textContent = produto.dataset.nome;
        modalDescricao.textContent = produto.dataset.descricao;
        modalPreco.textContent = `R$ ${parseFloat(produto.dataset.preco).toFixed(2)}`;
        btnComprarModal.onclick = () => {
            adicionarCarrinho(produto.dataset.nome, parseFloat(produto.dataset.preco), produto.dataset.img);
            modal.style.display = 'none';
        }
    });
});

spanFechar.onclick = () => { modal.style.display = 'none'; }
window.onclick = e => { if(e.target === modal) modal.style.display = 'none'; }

// Filtro de categorias
const linksFiltro = document.querySelectorAll('nav ul.menu li a');
linksFiltro.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        linksFiltro.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const categoria = link.getAttribute('data-filter');
        produtos.forEach(produto => {
            produto.style.display = (categoria === 'todos' || produto.dataset.categoria === categoria) ? 'block' : 'none';
        });
    });
});

// Toggle menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul.menu');
menuToggle.addEventListener('click', () => menu.classList.toggle('show'));

// Animação carrinho
function animarCarrinho() {
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.classList.add('shake');
    setTimeout(() => cartIcon.classList.remove('shake'), 300);
}

function finalizarCompra() {
    if(carrinho.length === 0){
        alert("Seu carrinho está vazio!");
        return;
    }

    // Monta a mensagem com todos os produtos
    let mensagem = "Olá, quero finalizar meu pedido:\n";
    carrinho.forEach(item => {
        mensagem += `- ${item.nome}: R$ ${item.preco.toFixed(2)}\n`;
    });
    mensagem += `Total: R$ ${total.toFixed(2)}`;

    // Codifica a mensagem para URL
    const mensagemURL = encodeURIComponent(mensagem);

    // Número do WhatsApp (substitua pelo seu)
    const numeroWhats = "5516988219014"; // exemplo: Brasil +55, DDD + número

    // Redireciona para o WhatsApp
    window.open(`https://wa.me/${numeroWhats}?text=${mensagemURL}`, "_blank");

    // Limpa o carrinho
    carrinho = [];
    total = 0;
    atualizarCarrinho();
}
