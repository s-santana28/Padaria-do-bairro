




////////////////////////////////////////////////////////////////////
// Carrinho abaixo:

let carrinho = [];

const produtosDisponiveis = {
    "Pão do Sol": { preco: 0.75 },
    "Rosca da Esquina": { preco: 1.99, promocao: true },
    "Sonho de Mel": { preco: 2.00 },
    "Biscoitos Luz da Tarde": { preco: 0.95 },
    "Torta Clara": { preco: 4.00},
    "Pão francês": { preco: 0.65},
    "Pão de açúcar": {preco: 0.70},
    "Croissant": {preco: 4.50},
    "Bolo de chocolate": {preco: 4.00},
    "Torta de morango": {preco: 5.00}

};

function adicionarCarrinho(nomeProduto) {

    let produto = produtosDisponiveis[nomeProduto];

    let itemExistente = carrinho.find(item => item.nome === nomeProduto);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            nome: nomeProduto,
            preco: produto.preco,
            quantidade: 1,
            promocao: produto.promocao || false
        });
    }

    atualizarCarrinho();
}

function removerItem(nomeProduto) {
    carrinho = carrinho.filter(item => item.nome !== nomeProduto);
    atualizarCarrinho();
}

function atualizarCarrinho() {

    let lista = document.getElementById("lista-carrinho");
    let totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(item => {

        let precoFinal = item.preco;

        // 🔥 Promoção automática (20% desconto)
        if (item.promocao) {
            precoFinal = item.preco * 0.8;
        }

        let subtotal = precoFinal * item.quantidade;
        total += subtotal;

        lista.innerHTML += `
            <div class="item-carrinho">
                ${item.nome} (${item.quantidade}) - ${formatarMoeda(subtotal)}
                <button onclick="removerItem('${item.nome}')">X</button>
            </div>
        `;
    });

    totalElemento.innerText = formatarMoeda(total);
}
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}



window.onscroll = function() {
    const botao = document.querySelector(".btn-topo");

    if (document.documentElement.scrollTop > 200) {
        botao.style.display = "block";
    } else {
        botao.style.display = "none";
    }
};

function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};


function finalizarPedido() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let numeroPedido = "PA" + Math.floor(Math.random() * 10000);

    let agora = new Date();
    let dataHora = agora.toLocaleString("pt-BR");

    let totalTexto = document.getElementById("total").innerText;

    let mensagem = `
        <div class="pedido-confirmado">
            <h3>Pedido realizado com sucesso! 🎉</h3>
            <p><strong>Número do pedido:</strong> ${numeroPedido}</p>
            <p><strong>Data:</strong> ${dataHora}</p>
            <p><strong>Total:</strong> ${totalTexto}</p>
        </div>
    `;

    document.getElementById("mensagem-pedido").innerHTML = mensagem;

    carrinho = [];
    atualizarCarrinho();
}

function resetarCarrinho() {

    if (carrinho.length === 0) {
        alert("O carrinho já está vazio!");
        return;
    }

    let confirmar = confirm("Tem certeza que deseja esvaziar o carrinho?");

    if (confirmar) {
        carrinho = [];
        atualizarCarrinho();
        document.getElementById("mensagem-pedido").innerHTML = "";
    }
}







