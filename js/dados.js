// Dados do site. Para mudar preço, texto ou prato, mexa só neste arquivo.
// Preços e horários conferidos em app.cardapioweb.com e no cardápio impresso (dezembro de 2026).

window.UNIDADES = {
    centro: {
        nome: 'Centro',
        pedir: 'https://app.cardapioweb.com/safari_hamburgueria',
        whats: '556798702018',
    },
    rita: {
        nome: 'Rita Vieira',
        pedir: 'https://app.cardapioweb.com/safariburger02',
        whats: '556732000154',
    },
};

// Pedidos pelo aplicativo: todos os dias, das 17h às 23h, nas duas unidades
window.HORARIO = { abre: 17, fecha: 23, fuso: 'America/Campo_Grande' };

window.CATEGORIAS = ['Burgers', 'Smash', 'Especiais', 'Entradas e fritas', 'Combos', 'Sobremesa', 'Bebidas'];

// centro / rita: preço em cada unidade (sem o campo = não vende naquela unidade)
// maisPedido: unidades em que o cardápio oficial marca o item como "mais pedido"
// salao: item que aparece só no cardápio impresso do salão
window.ITENS = [
    { id: 'ponta-de-costela', cat: 'Burgers', nome: 'Safari Ponta de Costela', centro: 45, rita: 41, maisPedido: ['centro', 'rita'], desc: 'Burger de ponta de costela, cheddar derretido, cebola caramelizada, alface americana, tomate e molho Safari.' },
    { id: 'bacon', cat: 'Burgers', nome: 'Safari Bacon', centro: 48, rita: 44, maisPedido: ['centro', 'rita'], desc: 'Burger de ponta de costela, fatias generosas de bacon crocante, muito cheddar, tomate e maionese artesanal.' },
    { id: 'burger', cat: 'Burgers', nome: 'Safari Burger', centro: 42, rita: 41, maisPedido: ['centro'], desc: 'Burger de ponta de costela, muçarela derretida, tomate, alface americana e maionese artesanal.' },
    { id: 'explorer', cat: 'Burgers', nome: 'Safari Explorer', rita: 49, maisPedido: ['rita'], desc: 'Pão selado na manteiga, provolone de búfala defumado, bacon crocante, rúcula, tomate e maionese artesanal.' },
    { id: 'ponta-duplo', cat: 'Burgers', nome: 'Ponta de Costela Duplo', centro: 67, rita: 61, desc: 'Dois burgers de ponta de costela, cheddar em dobro, cebola caramelizada, alface, tomate e molho Safari.' },
    { id: 'bacon-duplo', cat: 'Burgers', nome: 'Safari Bacon Duplo', centro: 70, rita: 66, maisPedido: ['centro'], desc: 'Dois burgers de ponta de costela, cheddar em dobro, bacon crocante, tomate e maionese artesanal.' },
    { id: 'burger-duplo', cat: 'Burgers', nome: 'Safari Burger Duplo', centro: 64, rita: 65, desc: 'Dois burgers de fraldinha, muçarela em dobro, tomate, alface americana e maionese artesanal.' },

    { id: 'smash-junior', cat: 'Smash', nome: 'Smash Junior', centro: 30, rita: 30, maisPedido: ['centro', 'rita'], desc: 'Smash de ponta de costela, muçarela e maionese artesanal.' },
    { id: 'smash-fletcher', cat: 'Smash', nome: 'Smash Fletcher', centro: 32, rita: 32, desc: 'Smash suculento, queijo, tomate, cebola roxa e maionese artesanal.' },
    { id: 'fletcher-bacon', cat: 'Smash', nome: 'Smash Fletcher Bacon', centro: 38, rita: 36, desc: 'Smash suculento, muçarela, bacon, cebola roxa e maionese artesanal.' },
    { id: 'smash-duplo', cat: 'Smash', nome: 'Smash Duplo', centro: 45, rita: 40, desc: 'Dois smashes, picles, queijo e muita maionese artesanal.' },

    { id: 'hot-dog', cat: 'Especiais', nome: 'Hot Dog Safari', centro: 36, rita: 32, desc: 'Salsicha Frankfurt, muçarela, cebola caramelizada, crispy de batata-doce e catchup defumado.' },
    { id: 'vegetariano', cat: 'Especiais', nome: 'Safari Vegetariano', centro: 39, rita: 38, desc: 'Burger de soja com vegetais e ervas, muçarela, alface americana, tomate e molho Safari.' },
    { id: 'chicken', semFoto: true, cat: 'Especiais', nome: 'Safari Chicken', rita: 37, desc: 'Filé de frango empanado, muçarela, alface, cebola roxa e maionese Safari.' },
    { id: 'picadinho', semFoto: true, cat: 'Especiais', nome: 'Picadinho de Filé', rita: 42, desc: 'Filé mignon picado e cebola caramelizada no pão francês, com muçarela e molho Safari.' },

    { id: 'mini-africano', cat: 'Entradas e fritas', nome: 'Mini Africano', centro: 45, desc: 'Três mini burgers com gorgonzola e geleia de pimenta. Prato premiado da casa.' },
    { id: 'batata-frita', cat: 'Entradas e fritas', nome: 'Batata Frita', centro: 35, rita: 22, desc: 'Batata frisé crocante, temperada com sal.' },
    { id: 'fritas-paprica', cat: 'Entradas e fritas', nome: 'Fritas com Páprica', centro: 38, rita: 25, desc: 'Batata frisé com sal e páprica defumada.' },
    { id: 'batata-rustica', cat: 'Entradas e fritas', nome: 'Batata Rústica', centro: 38, rita: 29, desc: 'Batata com casca, ervas finas e alho frito.' },
    { id: 'jacare', semFoto: true, salao: true, cat: 'Entradas e fritas', nome: 'Jacaré Safari', centro: 72, desc: 'Jacaré empanado, com limão e geleia de pimenta.' },
    { id: 'franguito', semFoto: true, salao: true, cat: 'Entradas e fritas', nome: 'Franguito Safari', centro: 49, desc: 'Iscas de frango na farinha panko, com geleia de pimenta e barbecue.' },
    { id: 'fritas-cheddar', semFoto: true, salao: true, cat: 'Entradas e fritas', nome: 'Fritas com Cheddar e Bacon', centro: 48, desc: 'Batata frisé, bacon e molho de cheddar cremoso.' },
    { id: 'mini-tradicional', semFoto: true, salao: true, cat: 'Entradas e fritas', nome: 'Mini Tradicional', centro: 45, desc: 'Três mini burgers com cheddar, tomate-cereja e molho Safari.' },

    { id: 'combo-ponta', cat: 'Combos', nome: 'Combo Ponta de Costela', centro: 67, rita: 67, itens: ['ponta-de-costela', 'batata-frita', 'coca-cola'], desc: 'Ponta de Costela, fritas e Coca-Cola 310 ml.' },
    { id: 'combo-bacon', cat: 'Combos', nome: 'Combo Safari Bacon', centro: 70, rita: 70, itens: ['bacon', 'batata-frita', 'coca-cola'], desc: 'Safari Bacon, fritas e Coca-Cola 310 ml.' },

    { id: 'chufritas', cat: 'Sobremesa', nome: 'Chufritas de Doce de Leite', centro: 28, rita: 22, desc: 'Cinco palitos de churros com açúcar, canela e doce de leite.' },

    { id: 'coca-cola', semFoto: true, cat: 'Bebidas', nome: 'Coca-Cola 310 ml', centro: 8, rita: 8 },
    { id: 'coca-zero', semFoto: true, cat: 'Bebidas', nome: 'Coca-Cola Zero 310 ml', centro: 8, rita: 8 },
    { id: 'guarana', semFoto: true, cat: 'Bebidas', nome: 'Guaraná Antarctica 350 ml', centro: 8, rita: 8 },
    { id: 'guarana-1l', semFoto: true, cat: 'Bebidas', nome: 'Guaraná Antarctica 1 litro', centro: 12, rita: 12 },
    { id: 'h2oh', semFoto: true, cat: 'Bebidas', nome: 'H2OH! Limão 500 ml', centro: 10 },
    { id: 'agua', semFoto: true, cat: 'Bebidas', nome: 'Água 350 ml, com ou sem gás', centro: 7, rita: 7 },
    { id: 'heineken', semFoto: true, cat: 'Bebidas', nome: 'Heineken long neck', centro: 14, desc: 'Venda proibida para menores de 18 anos.' },
    { id: 'heineken-zero', semFoto: true, cat: 'Bebidas', nome: 'Heineken Zero long neck', centro: 14 },
];

// Burgers que giram na bússola da abertura (precisam existir nas duas unidades)
window.BUSSOLA = ['ponta-de-costela', 'bacon', 'burger', 'smash-fletcher', 'ponta-duplo', 'smash-junior'];

// Opções da bandeja. "tamanho" é a largura da foto em % do lugar (uma lata é menor que um burger).
window.BANDEJA = {
    burger: [['ponta-de-costela', 86], ['bacon', 88], ['burger', 88], ['explorer', 82], ['ponta-duplo', 86], ['smash-fletcher', 84], ['smash-junior', 84], ['hot-dog', 100]],
    fritas: [['batata-frita', 100], ['batata-rustica', 80], ['chufritas', 96]],
    bebida: [['coca-cola', 62], ['coca-zero', 66], ['guarana', 74]],
};
