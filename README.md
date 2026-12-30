# 🌐 Landing Page — RayCo Tech

Landing page da **RayCo Tech** (Caxias do Sul/RS): landing pages para negócios e
assistência em informática. Projeto de prática e aprendizado de front-end.

🔗 **Página publicada:** https://raycoracini.github.io/Minha_land/

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, media queries)
- JavaScript puro (menu mobile, ano automático, animação de entrada)
- Fontes externas (Montserrat e Inter) e ícones Font Awesome

## ▶️ Como visualizar

Sem dependências: abra o arquivo `index.html` no navegador, ou use a extensão
**Live Server** no VS Code para recarregar a página a cada alteração.

## 🌿 Branch `versao-profissional` — o que mudou e como estudar

Esta branch traz uma versão revisada da página, feita para estudo: a ideia é
comparar com a versão original e entender cada melhoria. Nada aqui foi aplicado
na página publicada sem revisão.

**Como comparar:** abra o Pull Request desta branch e clique em **Files changed**.
Cada arquivo aparece lado a lado: à esquerda o código antigo, à direita o novo,
com as linhas removidas em vermelho e as adicionadas em verde.

### Correções básicas
- `charset` corrigido para **UTF-8** (estava "UFT-8") e `viewport` refeita —
  a vírgula fora das aspas prejudicava a exibição no celular.
- Favicon adicionado e `og:image` com URL absoluta (redes sociais exigem).
- Erros de português corrigidos ("informática", "Resolvemos", "entrará",
  "Assistência") e textos repetidos dos diferenciais reescritos.
- HTML válido: sem `</br>`, sem `<span>` envolvendo `<p>`, `&copy;` correto.

### Links que funcionam
- Botão de WhatsApp agora abre conversa de verdade (`wa.me`) com mensagem
  de orçamento já preenchida.
- E-mail do rodapé virou link `mailto:` e os ícones sociais apontam para
  Instagram, WhatsApp e e-mail reais. Tudo em português.

### Semântica e acessibilidade
- Um único `<h1>`, títulos de seção em `<h2>` e títulos internos em `<h3>`.
- Depoimentos com `<blockquote>`; estrelas e nomes deixaram de ser títulos.
- `aria-label` nos ícones sociais, `aria-hidden` nos ícones decorativos,
  `alt` descritivos nas imagens e foco visível para navegação com Tab.
- Contraste do rodapé clareado (estava quase ilegível).

### CSS mais limpo
- Variáveis que faltavam (`--fonte-subtitulo`, `--fonte-texto`) definidas;
  cores soltas viraram variáveis.
- Título principal com `clamp()` — cresce e diminui com a tela, sem media query.
- Classe base `.card` compartilhada: cada card só declara o que muda.
- Cards de serviço menos vazios (imagem com altura controlada).

### JavaScript (primeiro passo)
- **Menu mobile de verdade:** botão hambúrguer abre/fecha e fecha ao clicar
  em um link (antes o menu simplesmente sumia no celular).
- Ano do rodapé automático.
- Animação suave de entrada com `IntersectionObserver`, respeitando
  `prefers-reduced-motion` de quem prefere sem movimento.

### Performance
- Imagens com `loading="lazy"` e `width`/`height` para a página não "pular"
  enquanto carrega.

## 🚀 Próximos passos para estudar

- [ ] Rodar o Lighthouse (F12 → Lighthouse) e comparar as notas
- [ ] Converter imagens para WebP
- [ ] Criar uma seção de projetos de verdade
- [ ] Formulário de contato simples

## 👨‍💻 Autor

Desenvolvido por Rafael Coracini.
Projeto de prática e aprendizado.
