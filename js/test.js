function calcularTaxaEntrega(distancia){
    if(distancia <= 5){
        console.log("A sua entrega é gratuita")
    }else if(distancia <= 10){
        console.log("Sua entrega custa R$: 15,00")
    }else{
        console.log("A sua taxa de entrega é R$: 20,00")
    }
}
calcularTaxaEntrega(20);


//função tradicional
function calcularPreco(preco,produto){
    return preco*produto;
}

//arrow function() =>{}
    const calcularPrecos = (preco,produto) => preco*produto;



    // git add .
    // git commit -m "padaria"
    // git push


    var nomePadaria = "Padaria Solar";


let telefonePadaria = "(11) 5626-6011";


const enderecoPadaria = "Rua Samu Anold, 1023 - São Paulo";


let precoPao = 0.75;
let precoRosca = 1.99;
let precoSonho = 2.00;


let estoquePao = 100;
let estoqueRosca = 50;
let estoqueSonho = 30;


let produtos = ["Pão do Sol", "Rosca da Esquina", "Sonho de Mel"];
let categorias = ["Pães", "Doces", "Salgados"];


let produtoExemplo = {
    nome: "Pão do Sol",
    preco: 0.75,
    estoque: 100,
    categoria: "Pães"
};

console.log("📦 Produto exemplo:", produtoExemplo);




function calcularPedido(preco, quantidade, valorPago) {

    let subtotal = preco * quantidade;

    
    let desconto = 0;
    if (quantidade >= 10) {
        desconto = subtotal * 0.1; 
    }

    let totalComDesconto = subtotal - desconto;

   
    let imposto = totalComDesconto * 0.05;

    
    let taxaEntrega = 5;

    let totalFinal = totalComDesconto + imposto + taxaEntrega;

    let troco = valorPago - totalFinal;

    
    let pontos = Math.floor(totalFinal);

    console.log("Subtotal:", subtotal);
    console.log("Desconto:", desconto);
    console.log("Imposto:", imposto);
    console.log("Total Final:", totalFinal);
    console.log("Troco:", troco);
    console.log("Pontos ganhos:", pontos);

    return totalFinal;
}


calcularPedido(2.00, 12, 50);




function capitalizar(nome) {
    return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

console.log(capitalizar("ygor"));


function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

console.log(formatarMoeda(10.5));


function gerarCodigo(nome, numero) {
    return nome.substring(0,3).toUpperCase() + numero.toString().padStart(3, "0");
}

console.log(gerarCodigo("pao", 1));


function dataAtual() {
    let agora = new Date();
    return agora.toLocaleString("pt-BR");
}

console.log("Pedido feito em:", dataAtual());





let carrinho1 = [];

function adicionarCarrinho(produto) {
    carrinho1.push(produto);
    console.log("🛒 Carrinho:", carrinho1);
}

function removerCarrinho(produto) {
    carrinho1 = carrinho1.filter(item => item !== produto);
    console.log("🛒 Carrinho atualizado:", carrinho);
}

adicionarCarrinho("Pão do Sol");
adicionarCarrinho("Sonho de Mel");

removerCarrinho("Pão do Sol");



let maisVendidos = {
    "Pão do Sol": 25,
    "Rosca da Esquina": 10,
    "Sonho de Mel": 18
};

console.log("🏆 Ranking:", maisVendidos);





let cliente = {
    nome: "Ygor",
    telefone: "11999999999",
    pontos: 120
};

let pedido = {
    cliente: cliente,
    itens: carrinho1,
    total: 0,
    status: "Em preparo"
};

let padaria = {
    nome: nomePadaria,
    endereco: enderecoPadaria,
    telefone: telefonePadaria,
    produtos: produtos
};

let configuracoes = {
    moeda: "BRL",
    descontoPadrao: 0.05,
    taxaEntrega: 5
};


cliente.pontos += 10;
pedido.status = "Saiu para entrega";

console.log("👤 Cliente atualizado:", cliente);
console.log("📦 Pedido:", pedido);
console.log("🏪 Padaria:", padaria);
console.log("⚙️ Configurações:", configuracoes);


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
}