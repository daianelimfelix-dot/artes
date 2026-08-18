# Studio Edita — Loja de artes editáveis no Canva

Site estático responsivo para venda de produtos digitais editáveis no Canva.

## Como abrir

1. Extraia o ZIP.
2. Abra `index.html` no navegador.
3. Não precisa instalar dependências.

## O que já funciona

- Catálogo responsivo.
- Busca por nome/categoria.
- Filtros por categoria.
- Modal de detalhes.
- Carrinho com `localStorage`.
- Checkout demonstrativo.
- Tela pós-compra com links do Canva.
- Layout adaptado para desktop e celular.

## Como cadastrar ou editar produtos

Abra `app.js` e altere o array `products` no início do arquivo.

Campos principais:

- `name`: nome do produto.
- `category`: categoria.
- `price`: preço.
- `description`: descrição.
- `formats`: informações rápidas.
- `artTitle`, `artCaption`, `artLabel`: texto da miniatura demonstrativa.
- `bg`, `artBg`, `artText`: cores.
- `canvaUrl`: link do template no Canva.

Troque `https://www.canva.com/` pelo seu link real de modelo/template.

## Importante sobre pagamentos

O checkout incluído é uma SIMULAÇÃO de interface. Ele não cobra dinheiro.
Para colocar a loja em produção, conecte o checkout a um backend e a um gateway de pagamento, por exemplo Mercado Pago, Stripe ou outro provedor.

A liberação do link do Canva deve acontecer somente depois da confirmação real do pagamento no backend.

## Arquivos

- `index.html`: estrutura da loja.
- `styles.css`: aparência e responsividade.
- `app.js`: produtos, filtros, carrinho e checkout demonstrativo.
