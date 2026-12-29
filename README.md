<div align="center">

# 🍔 Safari Burger & Grill

**Site de hamburgueria com uma bússola giratória para escolher o burger.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

### [🌐 Ver o site no ar](https://safariburger.vercel.app)

<img src="docs/tela-inicial.png" alt="Tela inicial do site, com a bússola de burgers" width="850">

</div>

> [!NOTE]
> Este projeto é uma **proposta de site**, não o site oficial da hamburgueria. A marca, o logo e as fotos pertencem aos seus donos.

## ✨ Funcionalidades

- **Bússola interativa:** gire e veja nome, descrição e preço de cada burger
- **Bandeja de pedido:** monte o pedido na própria página
- **Cardápio em abas**, com foto dos pratos
- **Duas unidades**, cada uma com os seus preços
- **"Aberto agora"**, calculado pelo horário de funcionamento
- **Layout adaptado para celular**

## 🧠 Como a bússola funciona

Os seis burgers ficam a 60 graus um do outro. O JavaScript muda a variável `--giro` do CSS e o disco gira. Cada foto gira o mesmo tanto para o lado contrário, por isso o burger continua em pé.

## 🚀 Como rodar

```bash
git clone https://github.com/Tulin26/SafariBurger.git
cd SafariBurger
npx serve
```

Depois, abra no navegador o endereço que aparecer no terminal. O projeto não tem dependências para instalar.

## 📁 Estrutura

```text
SafariBurger/
├── index.html      # Textos e estrutura da página
├── css/site.css    # Cores, tamanhos e ajustes para celular
├── js/dados.js     # Preços, pratos, unidades e horários
├── js/site.js      # Bússola, bandeja, abas e unidades
├── img/            # Fotos e ilustrações
└── docs/           # Guia de manutenção e capturas de tela
```

Para mudar preços ou publicar, veja o [guia de manutenção](docs/MANUTENCAO.md).

---

<div align="center">Feito por <a href="https://github.com/Tulin26">Tulin26</a></div>
