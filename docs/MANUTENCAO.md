# Safari Burger & Grill: proposta de site

Site de uma página, feito com HTML, CSS e JavaScript puro. Não usa XAMPP, PHP nem banco de dados.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Textos e estrutura da página |
| `css/site.css` | Cores, tamanhos e ajustes para celular |
| `js/dados.js` | **Preços, pratos, unidades e horário.** É aqui que se atualiza o cardápio |
| `js/site.js` | Bússola, bandeja, abas do cardápio, troca de unidade e "aberto agora" |
| `img/recortes/` | Comidas sem fundo (bússola e bandeja) |
| `img/cardapio/` | Fotos quadradas do cardápio |
| `vercel.json` | Cabeçalhos de segurança da Vercel |

## Como mudar um preço

Abra `js/dados.js`, ache o prato e troque o número. `centro` e `rita` são os preços de cada unidade.
Se um dos dois não existir, o prato não aparece naquela unidade.

## Como funciona a bússola

Cada burger fica a 60 graus do outro. O JavaScript muda a variável `--giro` do CSS, o disco gira e cada
foto gira o mesmo tanto para o lado contrário, por isso o burger continua em pé.

## Como publicar uma mudança

Dentro desta pasta: `npx vercel deploy --prod`

## O que confirmar com o dono antes de virar site oficial

1. Horário: o Instagram diz até 23h30 e o cardápio de pedidos diz até 23h.
2. Preços e pratos do salão (vieram da foto do cardápio impresso): Jacaré, Franguito, Fritas com Cheddar e Bacon, Mini Tradicional.
3. WhatsApp do Centro: (67) 9870-2018, tirado do cardápio de pedidos.
4. A frase "sem glúten" (está no cardápio impresso; confirmar por causa de quem tem alergia).
5. Autorização para usar o logo e as fotos, que vieram do cardápio de pedidos deles.

Depois de aprovado: apagar a linha `noindex` do `index.html` e a frase "Proposta de site" do rodapé.
