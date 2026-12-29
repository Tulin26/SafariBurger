// Interações do site do Safari (JavaScript puro, sem bibliotecas).

const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => [...document.querySelectorAll(seletor)];
const item = (id) => ITENS.find((i) => i.id === id);
const reais = (valor) => 'R$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const recorte = (id) => `img/recortes/${id}.webp`;
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

let unidade = 'centro'; // unidade escolhida no topo; os preços do site inteiro seguem ela

function criar(tag, texto, classe) {
    const elemento = document.createElement(tag);
    if (texto) elemento.textContent = texto;
    if (classe) elemento.className = classe;
    return elemento;
}

// Troca a foto: a antiga sai para o lado e a nova cai no lugar
function trocarFoto(foto, id) {
    const primeira = !foto.getAttribute('src');
    if (foto.dataset.id === id) return;
    if (!primeira && !menosMovimento) {
        const saindo = foto.cloneNode();
        saindo.alt = '';
        saindo.classList.add('saindo');
        foto.after(saindo);
        saindo.animate({ transform: ['none', 'translateX(-55%) rotate(-14deg)'], opacity: [1, 0] }, { duration: 300, easing: 'ease-in' })
            .onfinish = () => saindo.remove();
        foto.animate({ transform: ['translateY(-45%) rotate(7deg)', 'translateY(2%)', 'none'], opacity: [0, 1, 1] },
            { duration: 480, delay: 140, easing: 'cubic-bezier(.3, .8, .4, 1)', fill: 'backwards' });
    }
    foto.dataset.id = id;
    foto.src = recorte(id);
}

// ---------- 1. Bússola: gira e escolhe o burger ----------
const bussola = $('.bussola');
const PASSO = 360 / BUSSOLA.length;
let volta = 0; // quantos passos a bússola já girou (pode passar de uma volta ou ser negativo)
const naPonta = () => ((volta % BUSSOLA.length) + BUSSOLA.length) % BUSSOLA.length;

BUSSOLA.forEach((id, i) => {
    const ponto = criar('div', '', 'ponto');
    ponto.style.setProperty('--angulo', i * PASSO + 'deg');
    const botao = criar('button');
    botao.type = 'button';
    botao.setAttribute('aria-label', item(id).nome);
    const foto = criar('img');
    foto.src = recorte(id);
    foto.alt = '';
    botao.append(foto);
    botao.addEventListener('click', () => {
        // Gira pelo caminho mais curto até o burger tocado
        let passos = i - naPonta();
        if (passos > BUSSOLA.length / 2) passos -= BUSSOLA.length;
        if (passos < -BUSSOLA.length / 2) passos += BUSSOLA.length;
        girar(passos);
    });
    ponto.append(botao);
    $('.mostrador').append(ponto);
});

function girar(passos) {
    volta += passos;
    bussola.style.setProperty('--giro', -volta * PASSO + 'deg');
    const burger = item(BUSSOLA[naPonta()]);
    $$('.ponto button').forEach((botao, i) => botao.setAttribute('aria-pressed', i === naPonta()));
    trocarFoto($('#burger-foto'), burger.id);
    $('#burger-foto').alt = burger.nome;
    $('#burger-nome').textContent = burger.nome;
    $('#burger-desc').textContent = burger.desc;
    $('#burger-preco').textContent = reais(burger[unidade]);
}
$('#girar-volta').addEventListener('click', () => girar(-1));
$('#girar-vai').addEventListener('click', () => girar(1));

// Passar o dedo de lado também gira
let toqueInicial = null;
bussola.addEventListener('touchstart', (e) => { toqueInicial = e.touches[0].clientX; }, { passive: true });
bussola.addEventListener('touchend', (e) => {
    const distancia = e.changedTouches[0].clientX - toqueInicial;
    if (Math.abs(distancia) > 45) girar(distancia < 0 ? 1 : -1);
});

// ---------- 2. Bandeja: monte o pedido ----------
const bandeja = { burger: 'ponta-de-costela', fritas: 'batata-frita', bebida: 'coca-cola' };
const opcoesDe = (lugar) => BANDEJA[lugar].filter(([id]) => item(id)[unidade]);

function mostrarBandeja() {
    Object.keys(BANDEJA).forEach((lugar) => {
        const opcoes = opcoesDe(lugar);
        // Se a unidade não vende o item escolhido, volta para o primeiro da lista
        if (!opcoes.some(([id]) => id === bandeja[lugar])) bandeja[lugar] = opcoes[0][0];
        const escolhido = item(bandeja[lugar]);

        const botao = $(`.lugar[data-lugar=${lugar}]`);
        const foto = botao.querySelector('img');
        const largura = opcoes.find(([id]) => id === escolhido.id)[1] + '%';
        // Espera a cópia que está saindo ser criada antes de mudar o tamanho
        trocarFoto(foto, escolhido.id);
        foto.style.width = largura;
        botao.setAttribute('aria-label', escolhido.nome + '. Trocar');

        const linha = $(`.comanda [data-lugar=${lugar}]`);
        linha.children[0].textContent = escolhido.nome;
        linha.children[1].textContent = reais(escolhido[unidade]);

        $(`.opcoes [data-lugar=${lugar}] div`).replaceChildren(...opcoes.map(([id]) => {
            const miniatura = criar('button');
            miniatura.type = 'button';
            miniatura.title = item(id).nome;
            miniatura.dataset.id = id;
            miniatura.setAttribute('aria-pressed', id === escolhido.id);
            const imagem = criar('img');
            imagem.src = recorte(id);
            imagem.alt = item(id).nome;
            miniatura.append(imagem);
            return miniatura;
        }));
    });

    // Se os três itens formam um combo da casa, vale o preço do combo
    const ids = Object.values(bandeja);
    const soma = ids.reduce((total, id) => total + item(id)[unidade], 0);
    const combo = ITENS.find((i) => i.itens && i.itens.every((id) => ids.includes(id)));
    $('#pedido-combo').hidden = !combo;
    if (combo) $('#pedido-combo').textContent = `${combo.nome}: você economiza ${reais(soma - combo[unidade])}`;
    const total = combo ? combo[unidade] : soma;
    $('#pedido-total').textContent = reais(total);

    const linhas = ['Olá! Montei este pedido no site:', ...ids.map((id) => '- ' + item(id).nome)];
    if (combo) linhas.push(`(${combo.nome})`);
    linhas.push('Total no site: ' + reais(total));
    $('#pedido-whats').href = `https://wa.me/${UNIDADES[unidade].whats}?text=${encodeURIComponent(linhas.join('\n'))}`;
}

$$('.lugar').forEach((botao) => botao.addEventListener('click', () => {
    const ids = opcoesDe(botao.dataset.lugar).map(([id]) => id);
    bandeja[botao.dataset.lugar] = ids[(ids.indexOf(bandeja[botao.dataset.lugar]) + 1) % ids.length];
    mostrarBandeja();
}));
$('.opcoes').addEventListener('click', (evento) => {
    const miniatura = evento.target.closest('button');
    if (!miniatura) return;
    const { lugar } = miniatura.closest('[data-lugar]').dataset;
    bandeja[lugar] = miniatura.dataset.id;
    mostrarBandeja();
    // A lista foi refeita: devolve o foco para quem usa o teclado
    $(`.opcoes [data-id=${bandeja[lugar]}]`).focus({ preventScroll: true });
});

// ---------- 3. Cardápio ----------
let categoria = CATEGORIAS[0];

function mostrarCardapio() {
    $$('.abas button').forEach((aba) => aba.setAttribute('aria-pressed', aba.textContent === categoria));
    const itens = ITENS.filter((i) => i.cat === categoria && i[unidade]);
    // Primeiro os que têm foto, depois os que só têm texto
    itens.sort((a, b) => Boolean(a.semFoto) - Boolean(b.semFoto));
    $('.pratos').replaceChildren(...itens.map((i) => {
        const cartao = criar('article', '', i.semFoto ? 'prato sem-foto' : 'prato');
        if (!i.semFoto) {
            const foto = criar('img');
            foto.src = `img/cardapio/${i.id}.webp`;
            foto.alt = '';
            foto.width = foto.height = 520;
            foto.loading = 'lazy';
            cartao.append(foto);
        }
        const texto = criar('div');
        const topo = criar('div', '', 'prato-topo');
        topo.append(criar('h3', i.nome), criar('strong', reais(i[unidade])));
        texto.append(topo);
        if (i.desc) texto.append(criar('p', i.desc));
        if (i.maisPedido?.includes(unidade)) texto.append(criar('span', 'Mais pedido', 'selo'));
        if (i.salao) texto.append(criar('span', 'Servido no salão', 'selo selo-salao'));
        cartao.append(texto);
        return cartao;
    }));
}
CATEGORIAS.forEach((nome) => {
    const aba = criar('button', nome);
    aba.type = 'button';
    aba.addEventListener('click', () => { categoria = nome; mostrarCardapio(); });
    $('.abas').append(aba);
});

// ---------- 4. Troca de unidade ----------
function mudarUnidade(nova) {
    unidade = nova;
    try { localStorage.setItem('unidade', nova); } catch { /* navegação privada: só não guarda */ }
    $$('[data-unidade]').forEach((botao) => botao.setAttribute('aria-pressed', botao.dataset.unidade === nova));
    $$('[data-nome-unidade]').forEach((e) => { e.textContent = UNIDADES[nova].nome; });
    $$('[data-pedir]').forEach((link) => { link.href = UNIDADES[nova].pedir; });
    girar(0);
    mostrarBandeja();
    mostrarCardapio();
}
$$('[data-unidade]').forEach((botao) => botao.addEventListener('click', () => mudarUnidade(botao.dataset.unidade)));

// ---------- 5. Aberto agora ----------
function textoAberto(data = new Date()) {
    const hora = Number(new Intl.DateTimeFormat('en-US', { timeZone: HORARIO.fuso, hour: 'numeric', hourCycle: 'h23' }).format(data));
    if (hora >= HORARIO.abre && hora < HORARIO.fecha) return `Aberto agora, pedidos até ${HORARIO.fecha}h`;
    return `Abre ${hora < HORARIO.abre ? 'hoje' : 'amanhã'} às ${HORARIO.abre}h`;
}
$$('[data-aberto]').forEach((e) => { e.textContent = textoAberto(); });

// ---------- Início ----------
let guardada = null;
try { guardada = localStorage.getItem('unidade'); } catch { /* sem acesso: usa o Centro */ }
mudarUnidade(Object.hasOwn(UNIDADES, guardada ?? '') ? guardada : 'centro');
