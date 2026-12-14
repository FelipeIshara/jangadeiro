# Jangadeiro Têxtil

Site institucional em HTML, CSS e JavaScript puro, com um endpoint PHP para o formulário Trabalhe conosco. Não há etapa de build, `package.json` ou suíte de testes no repositório atual.

As convenções para desenvolvimento com IA estão em [AGENTS.md](AGENTS.md). O design aprovado orienta a aparência; os padrões existentes podem evoluir para atendê-lo.

O registro consolidado de decisões do cliente, links apenas visuais e trabalhos deixados para depois está em [PENDENCIAS.txt](PENDENCIAS.txt). Atualize os estados nesse arquivo conforme os itens forem resolvidos; as seções abaixo detalham as referências e o histórico.

## Executar localmente

Na raiz do repositório, com PHP instalado:

```powershell
php -S localhost:8000 -t docs
```

Abra <http://localhost:8000/>. Encerre o servidor com `Ctrl+C`.

Para uma prévia apenas dos arquivos estáticos, com Python instalado:

```powershell
python -m http.server 8000 --directory docs
```

A prévia com Python não executa o formulário PHP. PHP CLI 8.2.12 está disponível no ambiente inspecionado; isso não define a versão mínima suportada. Os servidores locais não foram iniciados nesta etapa de documentação.

Fontes do Google, ícones Font Awesome e Turnstile dependem de serviços externos. O envio real depende também de configuração SMTP, conectividade e autorização do domínio no Turnstile.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `docs/index.html` | Home atual |
| `docs/nossa-origem/index.html` | Nossa Origem / Quem somos, com trajetória animada |
| `docs/css/origin.css`, `docs/origin.js` | Layout e animações da linha do tempo institucional |
| `archive/products/index.html` | HTML da antiga página de Produtos, preservado fora da raiz pública |
| `docs/products/activewear/`, `docs/products/athleisure/` | Linhas de produto implementadas |
| `docs/css/products/product-line.css`, `docs/product-line.js` | Layouts e interações compartilhados das linhas |
| `docs/sustainability/index.html` | Sustentabilidade |
| `docs/responsibility/index.html` | Responsabilidade |
| `docs/css/responsibility/page.css`, `docs/responsibility.js` | Layout e entradas da página de Responsabilidade |
| `docs/atendimento/index.html` | Canais de Atendimento: fábrica, pronta entrega, importados e outlet |
| `docs/css/contact.css`, `docs/atendimento.js` | Layout e animação de entrada de Atendimento |
| `docs/css/style.css`, `reset.css` | Estilos de base |
| `docs/css/header.css`, `footer.css`, `components/` | Estilos compartilhados |
| `docs/css/main/`, `products/`, `sustainability/`, `responsibility/` | Estilos por página ou seção |
| `docs/main.js` | Cabeçalho, carrossel de linhas e formulário |
| `docs/script.js` | Animações de entrada com IntersectionObserver |
| `docs/smooth-scroll.js` | Navegação por âncoras, inclusive entre páginas |
| `docs/representatives.js` | Contatos e interação do mapa |
| `docs/images/`, `videos/`, `pdfs/` | Assets públicos existentes |
| `docs/enviar.php` | Validação do formulário, Turnstile, PDF e email |
| `libs/PHPMailer/src/` | Biblioteca usada pelo endpoint PHP |

`docs/` é a raiz pública do site. O ambiente de produção e o processo de publicação ainda não estão documentados.

## Formulário

O endpoint lê `.env` na raiz do repositório e carrega PHPMailer de `libs/`. O `.env` é ignorado pelo Git; não inclua credenciais na documentação ou em arquivos públicos.

Use `.env-example` como relação inicial de variáveis, conferindo os valores reais do projeto: o exemplo e alguns valores padrão ainda contêm nomes de outro projeto. O endpoint aceita também `FROM_EMAIL`, `SUCCESS_REDIRECT` e `ERROR_REDIRECT`. Não sobrescreva um `.env` existente.

O fluxo inclui validação no servidor, Turnstile, proteção por campo oculto e anexo PDF opcional de até 5 MB. As mudanças visuais devem preservar esse contrato. Validação do envio real é uma tarefa específica; não dispare emails como parte de uma simples revisão de layout.

## Mapa atual e referências do Figma

Último levantamento: 10/12/2026. Arquivo: [Jangadeiro no Figma](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro).

Os frames abaixo foram localizados por metadados. A presença de um frame não confirma aprovação final pelo cliente. As rotas das linhas implementadas constam na tabela; as demais continuam pendentes.

| Página | Implementação atual | Frame |
| --- | --- | --- |
| Home | Em `/`, sem as antigas seções Origem/Plataforma, com faixa branca de trajetória e oito estados com contato no mapa | [557:532](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=557-532) |
| Nossa Origem / Quem somos | Implementada em `/nossa-origem/`; item Quem somos dos cabeçalhos conectado | [1513:1291](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1513-1291) |
| Produtos / Inspirar com moda | Retirada do site; HTML em `archive/products/index.html`. Portfólio abre as cinco linhas em dropdown | Equivalente direto não localizado entre os frames principais de `site` |
| Sustentabilidade | Atualizada em `/sustainability/`; conferência do estado final de Mudanças Climáticas pendente por limite do MCP (P18) | [557:468](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=557-468) |
| Responsabilidade | Atualizada em `/responsibility/` pelos prints fornecidos; foto exata de Eficiência operacional pendente (P19) | [1701:2538](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1701-2538) |
| Atendimento | Implementada em `/atendimento/`, com acesso pelos onze cabeçalhos e quatro canais de telefone/WhatsApp | [1705:3683](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1705-3683) |
| Activewear | Implementada em `/products/activewear/`, com acesso pelo card da Home | [1668:3801](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1668-3801) |
| Athleisure | Implementada em `/products/athleisure/`, com acesso pelo card da Home | [1674:639](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1674-639) |
| Underwear | Implementada em `/products/underwear/`, com acesso pelo card da Home | [1662:3343](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1662-3343) |
| Casual | Implementada em `/products/casual/`, com acesso pelo card da Home | [1670:4229](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1670-4229) |
| Beachwear | Implementada em `/products/beachwear/`, com acesso pelo card da Home | [1570:1801](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1570-1801) |

No levantamento inicial, nenhuma página havia sido validada no navegador ou aprovada visualmente. Os estados acima descrevem a presença de código e o levantamento estrutural; o progresso posterior está registrado abaixo.

## Evidências e limites do levantamento

- A página `site` do Figma (`557:391`) contém os dez frames de páginas listados, além de elementos auxiliares. Há também páginas chamadas `componentes` e `tipografia`, cujo conteúdo não foi consultado.
- As cinco linhas de produto têm referência desktop de 1440 px e alturas próximas, entre 4615 e 4643 px. Compartilham a sequência: banner, fibras, gramaturas, aplicações, Tecnologias Flex, estamparia/cores, faixa final e rodapé. Há pequenas diferenças de dimensões; não suponha conteúdo idêntico.
- A Home apresenta banner, bloco institucional, linhas, representantes, faixa de benefícios, trabalhe conosco e rodapé. Em 13/12/2026, os blocos extensos de Origem e Plataforma foram removidos a pedido do usuário; o parágrafo de trajetória permanece em uma faixa branca independente.
- O rodapé observado no Figma distribui perfis de atendimento e redes de forma diferente do HTML atual.
- Algumas instâncias vieram em branco nas capturas de Home, Quem somos e Sustentabilidade, apesar de constarem nos metadados. Não interprete isso como instrução para remover conteúdo, formulário ou texto.
- Não foram obtidas especificações detalhadas de cores, fontes, assets e interações de todos os blocos. Não houve chamada a `get_design_context` no levantamento inicial; a seção Nossas linhas foi consultada posteriormente.
- O usuário confirmou que Nossas linhas não tem versão responsiva no Figma; a adaptação fica por conta do desenvolvimento. Referências mobile das demais páginas e aprovação final de todos os frames ainda não foram confirmadas.
- O levantamento anterior usou uma abertura de sessão, duas consultas de metadados e três capturas. Nenhuma nova consulta ao Figma foi feita para escrever esta documentação. Esses números não representam o saldo da conta.

## Decisões pendentes

| Definição | Quando resolver |
| --- | --- |
| Quais frames representam a versão final aprovada | Antes de implementar a página correspondente |
| Existência de layout mobile e comportamento esperado das interações | Na primeira página de referência; registrar adaptações quando necessário |
| Ambiente de publicação e configuração de envio | Antes de validar integração ou publicar |

Essas definições não impedem a preparação técnica. Evite remover páginas ou conteúdo existente com base apenas no levantamento.

## Ordem de implementação proposta

1. Confirmar a referência Activewear e as definições necessárias à sua rota; consultar detalhes do frame apenas quando a implementação for autorizada.
2. Implementar Activewear completa em desktop e mobile, estabelecendo estilos e comportamentos compartilhados entre produtos. Definir nessa tarefa como compartilhar estrutura e conteúdo sem acrescentar complexidade desnecessária.
3. Validar a primeira página visualmente antes de replicar a base. Separar validação técnica de aprovação pelo cliente.
4. Implementar Athleisure, Underwear, Casual e Beachwear, conferindo os conteúdos e variações específicos.
5. Atualizar navegação, cabeçalho e rodapé conforme o mapa decidido. Priorizar mudanças compartilhadas necessárias aos produtos durante a primeira implementação.
6. Atualizar Home e Quem somos, preservando o conteúdo existente até resolver seu destino; revisar Sustentabilidade, Responsabilidade e Atendimento em tarefas próprias.
7. Conferir o conjunto de páginas e a integração do formulário no ambiente adequado antes da publicação.

A ordem é uma proposta de trabalho, não aprovação automática das decisões pendentes. O usuário priorizou ajustes pontuais na Home antes das páginas de produtos; Activewear continua como candidata a referência quando esse trabalho começar.

## Progresso: atualização institucional da Home e mapa

- Em 13/12/2026, o usuário autorizou remover Nossa Origem e Nossa Plataforma da Home (P01 resolvida). O vídeo, os cinco cards de produtos, o formulário, o rodapé e a página separada `/nossa-origem/` foram preservados. Quem somos continua abrindo essa página.
- O texto “Nossa trajetória é construída...” foi mantido integralmente entre o vídeo e Nossas linhas, sem imagem de fundo. O frame `557:532` confirma fundo branco, texto preto em Inter 20 px / 32,4 px, largura de referência 1180 px e faixa desktop de 223 px. O texto foi centralizado verticalmente em fluxo normal; em telas menores, a faixa cresce com o parágrafo e usa texto de 18/16 px para leitura.
- Estilos isolados em `docs/css/main/home-trajectory.css`, substituindo o antigo `platform.css`, que não tinha outros consumidores. Removido o estilo inline do bloco anterior. A entrada usa o observador já existente de `script.js`, com movimento vertical e aproximadamente 2,08 s; redução de movimento e impressão desativam a animação local. Nenhum JS compartilhado foi alterado.
- Ativados RN, RJ, RS e GO usando a interação existente do mapa, sem alterar os desenhos SVG. RN usa o contato Nordeste, `(85) 4009-3196`; RJ, RS e GO usam Sul e Sudeste, `(85) 4009-3214`. Goiás compartilha esse card por definição do usuário, embora pertença ao Centro-Oeste. Os quatro estados recebem destaque, rótulo acessível e acesso por clique, toque e Enter. São oito estados ativos no total: CE, PE, RN, SP, RJ, SC, RS e GO; os demais continuam em P14.
- Figma consultado somente para esta composição: um contexto da Home e uma leitura de interações. A tentativa de ler a variante final `1496:205`, indicada pelo protótipo, retornou seleção inválida; não houve nova tentativa nem ampliação de consultas. O contexto principal forneceu conteúdo, tipografia, dimensões e fundo do bloco. A centralização vertical é a adaptação do layout; não foi comparada a uma captura dessa variante final. Nenhuma alteração no Figma ou download de novos assets.
- Verificado em Chrome em 1440, 1920, 1280, 1024, 861, 860, 768, 390 e 320 px: faixa branca sem transbordamento, texto preservado e imagens locais carregadas. Capturas desktop/intermediária/mobile e mapa inspecionados. Os quatro estados abriram os contatos corretos por clique em 1440/1024 px e toque em 390 px; conferidos Enter, foco sem retângulo preto, Escape, links de WhatsApp e ausência de salto para âncoras inexistentes. A entrada do parágrafo concluiu naturalmente em 2,083538 s, com opacidade final 1, e foi desativada por redução de movimento. Comparação com Git confirmou preservação do formulário, rodapé, vídeo, Nossas linhas e paths SVG; fontes locais de imagem/script/CSS verificadas. Sem envio de mensagens ou formulários.
- P13 permanece: o documento ainda transborda em 861 px, como já registrado antes destes ajustes; a nova faixa não transborda. As outras larguras verificadas não apresentaram rolagem horizontal do documento. Sem validação em Safari/Firefox ou aprovação visual final pelo cliente. Os registros de preservação de Origem/Plataforma nas etapas anteriores abaixo são históricos e foram superados por P01.

## Progresso: Nossas linhas na Home

- Escopo inicial autorizado: aproximar apenas essa seção do Figma. Nossa Origem e Nossa Plataforma foram preservadas nessa etapa; sua remoção posterior está registrada em P01 e na atualização institucional acima.
- Referências consultadas: [seção `1550:1030`](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1550-1030) e [componente Activewear `1553:1094`](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1553-1094). Os demais cards retornados na consulta da seção serviram de comparação para os títulos sem quebra.
- O usuário confirmou que áreas brancas nas capturas anteriores contêm animações visíveis no modo Present. Não remover conteúdo com base nessas capturas.
- Implementado: título e subtítulo, tipografia Inter, cards de 580 px na referência desktop, gradiente, títulos em uma linha, enquadramento de imagem e revelação de descrição, divisor e chamada. A quebra indevida de Activewear no componente original foi corrigida conforme solicitação.
- Protótipo consultado: entrada com Smart Animate/ease-in em 300 ms e saída ease-out em 300 ms. A implementação usa transições CSS; não depende de um vídeo do Present.
- Os cinco PNGs existentes foram confirmados como idênticos aos assets retornados pelo Figma (SHA-256). Apenas os SVGs de divisor e seta foram adicionados em `docs/images/linhas/figma/`, sem URLs temporárias em runtime.
- Estilos limitados a `.home-lines`, em `docs/css/main/home-lines.css`. A seção na página atual de Produtos mantém o markup e os estilos anteriores. O JavaScript compartilhado distingue os cards da Home.
- Adaptação sem frame mobile: cinco cards acima de 1200 px, carrossel de três até 1200 px, dois até 860 px e um até 580 px. Controles de 48 px fora das fotos; descrições maiores até 860 px. Toque e Enter/Espaço alternam detalhes; Escape e saída do foco fecham; animações e rolagem respeitam redução de movimento.
- Os cards continuam como botões de detalhes enquanto as páginas e suas rotas não existem. A chamada visual Conheça a linha ainda não navega; converter para navegação quando os destinos estiverem implementados, preservando o acesso aos detalhes por toque.
- Verificado em Chrome headless: geometria e títulos sem transbordamento em 1440, 1280, 1201, 1200, 1024, 861, 860, 768, 581, 580, 550, 450, 390 e 320 px; detalhes de Activewear dentro do card; hover/saída, Enter/Espaço/Escape, toque para abrir/fechar, deslizar sem abrir detalhes acidentalmente, avanço até o último card com bloqueio da seta no final e redução de movimento. Capturas desktop e mobile foram inspecionadas. SVGs locais carregados com suas dimensões originais; fonte Inter carregada. Sintaxe de `main.js`, referências locais e whitespace do diff conferidos. O corpo da Home fora dessa seção foi comparado com a versão anterior e preservado.
- Limites: não houve teste de envio de email, aprovação do cliente ou validação em Safari/Firefox. Detectou-se largura excedente no documento a 861 px que permanece mesmo ocultando Nossas linhas; não foi corrigida por estar fora do escopo da seção.
- Consultas desta implementação: duas leituras de contexto de design e duas de interações, além da abertura de sessão e leitura das instruções do MCP. Não representam saldo disponível da conta.

## Progresso: faixa de atendimento, rodapé e foco do mapa

- Faixa adicionada somente na Home, entre Representantes Jangadeiro e Trabalhe conosco, conforme [frame `1706:4108`](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=1706-4108). Os cinco benefícios usam os assets locais em `docs/images/representatives/`; os textos permanecem legíveis e se reorganizam em três, duas ou uma coluna nas larguras menores.
- Ajuste posterior solicitado: a lista de benefícios utiliza o mesmo `.container` do bloco Representantes, sem centralização ou recuo independente. O primeiro ícone acompanha a margem esquerda do título e do texto nos breakpoints existentes. Conferido no Chrome em 1920, 1440, 1024, 390 e 320 px: mesmas coordenadas de início e itens sem transbordamento.
- Correção do ajuste de alinhamento: restaurado `box-sizing: border-box` na lista para incluir o padding vertical na altura mínima de 120 px, evitando a faixa de 180 px no desktop. Em layouts com várias linhas, a altura continua se adaptando ao conteúdo.
- O ícone de localização veio fragmentado em vetores no contexto do Figma. A exportação PNG trouxe um fundo cinza indesejado; foi substituída pela composição das camadas SVG originais, preservadas sem alteração e sem novas dependências.
- Rodapé implementado nas quatro páginas existentes, com CSS compartilhado e markup estático em cada HTML, conforme [frame `2085:1381`](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=2085-1381). Usa assets locais em `docs/images/footer/`, tipografia Inter, colunas institucionais/atendimento/redes e copyright de 2026. Substitui o conteúdo do rodapé anterior pelo conteúdo dessa referência.
- Sustentabilidade usa `#top` na própria página e o caminho relativo correspondente nas demais. Trabalhe conosco usa `#work-with` na Home e `../#work-with` nas páginas internas. Os destinos já existentes de Instagram principal e LinkedIn foram mantidos.
- Pendentes de URL confirmada: `@jangadeirotextil.fortaleza`, `@jangadeirotextiloutlet` e `@jangadeirotextil.pernambuco`. Esses três itens têm o visual previsto, sem links falsos, sem `href="#"` e sem comportamento de navegação. Ativá-los depois da definição do usuário.
- Mapa: removido o retângulo nativo de foco após clique/toque; a indicação por teclado permanece como contorno branco acompanhando o formato do estado. O clique continua abrindo o contato do representante.
- Validação realizada em Chrome headless: faixa e rodapé da Home em 1440, 1024 e 390 px; rodapé das quatro páginas nessas mesmas larguras; checagens adicionais de transbordamento dos componentes em 1251, 861, 601 e 320 px. Inspecionadas capturas desktop/mobile, carregamento e geometria dos assets. O rodapé desktop tem 292 px de altura como a referência. Conferidos clique real no mapa, abertura do contato, ausência de outline retangular e foco visível por teclado. Links, âncoras e assets locais das quatro páginas foram verificados; `git diff --check` passou.
- Limites: não foram testados envios de formulário, destinos externos ou outros navegadores. A faixa é informativa; os estados de hover dos componentes no protótipo não acrescentam ações de navegação nesta implementação.

### Atualização dos links de Instagram no rodapé

- Os três perfis antes visuais agora são links nos dez rodapés: [@jangadeirotextil.fortaleza](https://www.instagram.com/jangadeirotextil.fortaleza/), [@jangadeirotextiloutlet](https://www.instagram.com/jangadeirotextiloutlet/) e [@jangadeirotextil.pernambuco](https://www.instagram.com/jangadeirotextil.pernambuco/). O perfil principal `@jangadeiro.textil` e o LinkedIn mantêm seus destinos. Atendimento segue com seu encerramento próprio, sem rodapé completo.
- URLs construídas pelos nomes exatos já presentes no design/código, a pedido do usuário. O Instagram não pôde ser acessado pela ferramenta de leitura e as buscas não confirmaram os três perfis novos; a configuração dos links está concluída em P07, mas a disponibilidade/titularidade deve ser conferida na revisão de destinos externos de P16. Não considerar os perfis oficialmente verificados por esta alteração.
- Os 30 itens foram convertidos para âncoras com `target="_blank"` e `rel="noopener noreferrer"`, preservando texto, ícones, classes e o conteúdo fora do rodapé. Conferidos os quatro pares @/URL em cada um dos dez rodapés (40 associações) e a remoção dos marcadores pendentes somente desses itens. Sem alterações em CSS ou JavaScript e sem novas consultas ao MCP. Os registros anteriores de P07 nas seções de implementação abaixo descrevem o estado anterior a esta atualização.

## Progresso: Activewear

- Página em `docs/products/activewear/index.html`, com cabeçalho existente e novo rodapé; caminhos ajustados para dois níveis de diretório. Quem somos ainda leva à Home e Atendimento ao Linktree, conforme as decisões pendentes.
- Estrutura compartilhada: `docs/css/products/product-line.css` e `docs/product-line.js`. Assets, recortes e cartelas específicos ficam em `docs/images/products/activewear/` e `docs/css/products/activewear.css`. As próximas linhas podem reutilizar os componentes sem reutilizar automaticamente os conteúdos.
- Implementados banner, fibras, gramaturas, aplicações, nove tecnologias, estamparia, cartelas e chamada final. Textos essenciais do banner aparecem no carregamento, sem exigir hover. Corrigidas grafias evidentes do frame (conforto e equilíbrio).
- Três detalhes de gramatura e nove explicações de tecnologia usam `details/summary`, com hover, ativação por toque/teclado e fechamento por Escape. Textos completos consultados nos estados do protótipo. Em telas menores, os cards reorganizam-se em colunas; tipografia e conteúdo não dependem exclusivamente de hover. A animação do banner respeita redução de movimento.
- O card Activewear da Home agora é um link real. Em dispositivos de toque, sua descrição fica visível e o primeiro toque navega; os outros cards continuavam abrindo detalhes nessa etapa. As seções Nossa Origem e Nossa Plataforma foram preservadas nessa implementação e removidas posteriormente conforme P01.
- Conhecer estampas abre o catálogo fornecido em PDF e Falar com um especialista abre o WhatsApp Nordeste. Destinos confirmados posteriormente pelo usuário e implementados nas cinco linhas; P17 resolvida. Ver os caminhos e detalhes na seção de destinos das chamadas abaixo.
- Validação em Chrome: página em 1440, 1024, 390 e 320 px, sem rolagem horizontal e com imagens carregadas; capturas desktop e mobile inspecionadas. Conferidos os 12 componentes de detalhes, Enter/Escape, alternância de tecnologias e link Activewear da Home. Sintaxe dos scripts, assets, referências locais e caminhos internos conferidos. Não inclui aprovação do cliente, Safari/Firefox ou envio de formulários.
- Consulta ao Figma: um contexto completo, uma leitura de interações e doze contextos pontuais (três gramaturas e nove estados de tecnologia); nenhuma alteração no design. As ampliações foram comunicadas antes das consultas.
- Ajustes posteriores: removido o filtro que uniformizava indevidamente as cores dos ícones de fibras; SVGs originais preservados sobre o círculo vermelho. No mobile, tecnologias fechadas reservam 220 px em vez de 330 px; os detalhes abertos entram no fluxo e expandem a linha sem sobrepor os próximos itens. Conferidos no Chrome em 1440, 390 e 320 px, com capturas inspecionadas e abertura/fechamento dos nove detalhes mobile sem transbordamento.
- Hero: estado final `1725:1009` consultado para a animação. Títulos entram pela esquerda, divisor pela direita e descrição de baixo, com transição de aproximadamente 2,08 s e abertura do enquadramento da imagem. O gatilho foi adaptado do hover do protótipo para a primeira entrada na área visível, inclusive no carregamento; não repete a cada scroll. Conteúdo permanece visível sem JavaScript e com redução de movimento. Verificados no Chrome em 1440 e 390 px o estado intermediário e final, o disparo automático, a ausência de repetição ao retornar pelo scroll, redução de movimento e fallback com o script indisponível.

## Progresso: Athleisure

- Página completa em `docs/products/athleisure/index.html`, com cabeçalho e rodapé reutilizados e caminhos relativos ajustados. O card Athleisure da Home agora navega para `/products/athleisure/`; sua descrição permanece visível em dispositivos de toque.
- Reutiliza `product-line.css` e `product-line.js`. Conteúdo, imagens, recortes, tipografia das fibras e cartela ficam separados em `athleisure.css` e `images/products/athleisure/`. Assets idênticos aos de Activewear foram reutilizados sem duplicação; os SVGs originais foram preservados.
- Fotos exportadas do Figma foram convertidas para JPEG com qualidade 92, preservando a proporção e limitando a largura a 1920 px no hero, 1200 px nos cards e 512 px nas estampas. O conjunto passou de aproximadamente 95,5 MB para 4,8 MB; imagens fora da primeira tela usam carregamento adiado. Os arquivos temporários do MCP não são usados em runtime.
- Implementados hero com entrada automática, três fibras, três gramaturas com detalhes, seis aplicações, nove tecnologias, seis estampas, 17 cores essenciais e chamada final. As tecnologias apontam para os mesmos estados do protótipo de Activewear e reutilizam suas explicações; as gramaturas foram consultadas separadamente. Corrigidas grafias evidentes dos textos do frame.
- Aplicações usam um carrossel compartilhado com rolagem por toque, controles de 44 px e navegação por setas, Home e End ao focar a faixa. A composição mantém parte do próximo card visível. Os controles indicam os limites e respeitam redução de movimento.
- Sem referência mobile confirmada: cards em coluna, tecnologias em duas colunas com detalhes expansíveis e estamparia/cores empilhadas. No mobile, o banner recebe contraste adicional e as descrições de fibras passam de 12 para 14 px para facilitar a leitura.
- Conhecer estampas e Falar com um especialista conectados ao PDF fornecido e ao WhatsApp Nordeste, respectivamente, conforme a definição posterior do usuário (P17 resolvida).
- Validação em Chrome: 1440, 1024, 390 e 320 px, sem transbordamento horizontal ou imagens quebradas. Conferidos detalhes de gramaturas/tecnologias, Enter/Escape, acesso às seis aplicações, navegação por teclado no carrossel, menu mobile e link da Home. Capturas desktop/mobile inspecionadas; referências locais e sintaxe dos scripts conferidas. As adições compartilhadas são opcionais e a página Activewear foi conferida novamente.
- Consulta ao Figma: um contexto completo, uma leitura de interações e quatro contextos pontuais (três gramaturas e estado final do hero), além da abertura de sessão. A ampliação foi comunicada antes das consultas; nenhum design foi alterado. Não foram testados envio de formulário, Safari/Firefox ou aprovação pelo cliente.

## Progresso: Underwear

- Ajuste posterior: coluna de texto de Estamparia compactada, com menor espaçamento até a descrição e distância fixa de 48 px até a chamada (24 px no mobile), substituindo a margem automática que empurrava o botão ao fim da coluna. Alteração limitada a Underwear.
- Página em `docs/products/underwear/index.html`, reutilizando cabeçalho, rodapé, `product-line.css` e `product-line.js`. Variações isoladas em `underwear.css`; o card da Home navega para `/products/underwear/` e mantém a descrição visível no toque.
- Implementados hero animado, três fibras, três gramaturas, quatro aplicações (lingerie, sleepwear, segunda pele e masculino), nove tecnologias, seis estampas, 15 cores em três grupos (neutros, rosados e profundos) e chamada final. Fotografias e ícones correspondem aos assets da linha; elementos idênticos foram reutilizados das outras páginas.
- Gramaturas disponíveis: até 140 g/m², 150 a 190 g/m² e acima de 200 g/m², com explicações consultadas individualmente. Tecnologias reutilizam os mesmos estados do protótipo já consultados. O estado final da hero confirma o texto corrigido e o enquadramento; a entrada ocorre automaticamente na primeira exibição.
- Adaptação responsiva: aplicações passam de quatro para duas e depois uma coluna; tecnologias em duas colunas no mobile, detalhes acessíveis por toque e teclado, conteúdo empilhado e contraste adicional na hero. Sem frame mobile confirmado.
- Fotos convertidas para JPEG com proporções preservadas: aproximadamente 86,9 MB de exportações passaram para 4,7 MB. Ícones SVG originais preservados e imagens fora da primeira tela com carregamento adiado. Materiais auxiliares de implementação e validação ficam na pasta temporária do sistema, fora do repositório.
- Conhecer estampas e Falar com um especialista conectados ao PDF fornecido e ao WhatsApp Nordeste, respectivamente (P17 resolvida). Os perfis do rodapé são tratados em P07.
- Validado no Chrome em 1440, 1024, 390 e 320 px, sem transbordamento horizontal ou imagens quebradas. Capturas desktop/mobile inspecionadas; conferidos detalhes, Enter/Escape, nove tecnologias, menu mobile e navegação pelo card da Home. Assets, links, âncoras locais, IDs e sintaxe dos scripts conferidos. Não inclui Safari/Firefox, envio de formulários ou aprovação pelo cliente.
- Figma: um contexto completo, uma leitura de interações e quatro contextos pontuais (gramaturas e hero), além da abertura de sessão. Ampliação comunicada antes das consultas; nenhuma alteração no design.

## Progresso: Casual

- Página em `docs/products/casual/index.html`, com cabeçalho, rodapé e componentes compartilhados das linhas. Variações em `docs/css/products/casual.css` e assets em `docs/images/products/casual/`. Card da Home conectado à rota; descrições continuam visíveis em dispositivos de toque.
- Implementados hero com entrada automática, três fibras, três gramaturas, cinco aplicações em carrossel (T-shirts, polos, workwear, moda fashion e bermuda), nove tecnologias, seis estampas e 16 cores em neutros, terrosos e pontos de cor. Estamparia usa distância fixa entre descrição e chamada, evitando o botão empurrado para o fim da coluna.
- Gramaturas consultadas: até 160 g/m², 160 a 220 g/m² e acima de 240 g/m². Tecnologias reutilizam os mesmos estados do protótipo das linhas anteriores. Preservadas diferenças de fotos, ícones, recortes, tipografia e cartelas da linha.
- Sem referência mobile confirmada: fibras/gramaturas em coluna, tecnologias em duas colunas com detalhes expansíveis, estamparia e cores empilhadas, hero com contraste adicional. Carrossel permite toque, controles de 44 px e setas/Home/End ao focar a faixa; respeita redução de movimento.
- Fotos otimizadas para JPEG, com proporções preservadas: aproximadamente 119,2 MB passaram para 5,3 MB. SVGs originais preservados. Materiais auxiliares de implementação e validação permanecem na pasta temporária do sistema.
- Conhecer estampas e Falar com um especialista conectados ao PDF fornecido e ao WhatsApp Nordeste, respectivamente (P17 resolvida). Os perfis do rodapé são tratados em P07.
- Verificado em Chrome em 1440, 1024, 390 e 320 px: sem transbordamento horizontal nem imagens quebradas. Capturas desktop/mobile inspecionadas; conferidos detalhes de gramatura, nove tecnologias, Enter/Escape, acesso à quinta aplicação, navegação pelo carrossel, menu mobile e link da Home. Referências locais, âncoras, IDs e sintaxe do JavaScript conferidos. Sem validação em Safari/Firefox, envio de formulário ou aprovação do cliente.
- Figma: um contexto completo, uma consulta de interações e quatro contextos pontuais (três gramaturas e hero final), além da abertura de sessão. Ampliação comunicada previamente; nenhuma alteração no Figma.

## Progresso: Beachwear

- Página em `docs/products/beachwear/index.html`, com cabeçalho, rodapé e componentes compartilhados das linhas. Variações em `beachwear.css`, fotos e SVGs locais em `images/products/beachwear/`; assets idênticos aos existentes foram reutilizados. Os cinco cards da Home agora navegam para suas páginas.
- Implementados hero animado, três fibras, três gramaturas, quatro aplicações (esportes aquáticos, resort, piscina e praia), nove tecnologias, seis estampas e 22 cores em neutros, areia, oceano e accent. Estamparia mantém o destaque manuscrito e os dois parágrafos da referência; a galeria não estica seus espaços para acompanhar a coluna de cores.
- Gramaturas: até 160 g/m², 170 a 250 g/m² e acima de 260 g/m², com explicações próprias consultadas. As tecnologias usam os mesmos estados do protótipo já implementados nas outras linhas. Texto da hero entra na primeira exibição, respeitando redução de movimento.
- Adaptação sem referência mobile confirmada: cards em coluna, aplicações em quatro/duas/uma coluna conforme a largura, tecnologias em duas colunas com detalhes expansíveis por toque e teclado, estamparia/cores empilhadas e contraste adicional na hero.
- Fotos otimizadas para JPEG com proporções preservadas: aproximadamente 131,7 MB passaram para 5,5 MB. SVGs originais preservados; carregamento adiado nas imagens fora da primeira tela. Materiais auxiliares permanecem na pasta temporária do sistema, fora do repositório.
- Conhecer estampas e Falar com um especialista conectados ao PDF fornecido e ao WhatsApp Nordeste, respectivamente (P17 resolvida). Os perfis do rodapé são tratados em P07.
- Verificado em Chrome em 1440, 1024, 390 e 320 px, sem transbordamento horizontal nem imagens quebradas. Capturas desktop/mobile inspecionadas, detalhes de gramaturas, Enter/Escape, nove tecnologias, menu mobile e link da Home conferidos. Referências locais, âncoras, IDs e sintaxe do JavaScript verificados. Não inclui Safari/Firefox, envio de formulários ou aprovação do cliente.
- Figma: um contexto completo, uma consulta de interações e quatro contextos pontuais (gramaturas e hero final), além da abertura de sessão. Ampliação comunicada previamente; nenhuma alteração no design.

## Progresso: Nossa Origem / Quem somos

- Página em `docs/nossa-origem/index.html`, conforme o frame `1513:1291` e os seis estados finais consultados. Abertura Nossa Origem seguida pelos marcos 1940, 1964, 1982, 1998 e Hoje, com os textos e fotos próprios da referência. Reutiliza cabeçalho e rodapé; estilos e comportamento isolados em `origin.css` e `origin.js`.
- Definições aprovadas pelo usuário: rota `/nossa-origem/`, navegação por Quem somos em todos os cabeçalhos, linha lateral simplificada em uma coluna e animação uma única vez por bloco ao entrar na tela. Os nove cabeçalhos existentes foram conectados; o cabeçalho da nova página indica a página atual. Origem e Plataforma da Home foram preservadas nessa etapa; a remoção posterior da Home foi autorizada em P01, sem alterar esta página.
- Desktop: fotos e textos em colunas alternadas. Os oito SVGs originais da linha permanecem externos, com dimensões intrínsecas preservadas; a revelação por máscaras acompanha os trechos verticais e horizontais. A camada decorativa se adapta à largura e à altura efetiva dos blocos, sem fixar ou cortar a altura dos textos. Seis fotos PNG originais preservadas, já leves (aproximadamente 424 KB no conjunto).
- Até 1100 px: conteúdo em uma coluna e linha contínua à esquerda com marcadores junto às datas; fotos abaixo de cada texto e recortes adaptados em telas estreitas. As curvas desktop não atravessam o conteúdo nessa composição. O breakpoint foi escolhido pelo espaço necessário às duas colunas, sem frame mobile confirmado.
- Textos, títulos e fotos entram com duração próxima aos 2,08 s do protótipo, acionados pela entrada no viewport. A linha se revela junto com cada bloco; retornar pelo scroll ou mudar entre os layouts não reinicia os blocos concluídos. Conteúdo completo fica visível sem JavaScript, com redução de movimento, em impressão e ao abrir uma âncora direta.
- Validado em Chrome em 1440, 1920, 1280, 1101, 1100, 1024, 768, 390 e 320 px, sem transbordamento horizontal nem imagens quebradas. Capturas desktop, intermediária, mobile e durante a entrada inspecionadas. Conferidos os seis disparos por scroll, estados finais, ausência de repetição, redução de movimento inclusive alterada durante a sessão, menu mobile por Enter, fallback sem JavaScript e navegação pela Home. Referências locais, âncoras, IDs, dimensões dos SVGs e dez itens Quem somos verificados; comparação com Git confirmou que o conteúdo da Home foi preservado.
- Figma: uma leitura do frame, seis contextos dos estados finais e duas leituras das interações (destinos e tempos), além da abertura de sessão. A ampliação foi comunicada antes das seis consultas. Nenhuma alteração no Figma. Sem validação em Safari/Firefox ou aprovação visual final pelo cliente. Os três perfis de atendimento do rodapé seguem pendentes em P07.

## Progresso: Sustentabilidade

- Página `/sustainability/` atualizada para o frame `557:468`: hero, Processos e Vidas Sustentáveis, faixa de compromisso, Gestão Química Responsável, Descarga Zero, Controle de Produtos Químicos, Produtos Sustentáveis, três pilares, Gestão Ecoeficiente, Mudanças Climáticas e Água e Efluentes. Cabeçalho e rodapé reutilizados, com indicação da página atual e apenas um `id="top"`.
- Layout e animações isolados em `docs/css/sustainability/page.css` e `docs/sustainability.js`. Os CSSs anteriores da pasta permanecem como referência histórica, sem carregamento nessa página; não acrescentar novos ajustes neles. Nenhuma alteração no CSS ou JavaScript compartilhado.
- Conteúdo, fotos, divisores e ícones dos contextos do Figma. Removidas as faixas decorativas do layout anterior e o bloco Higg FEM/logo ZDHC que não constam na estrutura nova. O texto de Descarga Zero segue o estado final, com a referência ao CleanChain. As âncoras `#sustainability-actions`, `#sustainability-products` e `#top` foram preservadas.
- O botão Acesse não aparece no estado final do banner. Por solicitação do usuário em 13/12/2026, removido o link do relatório do título Sustentabilidade: o título permanece como texto, com a animação preservada. O arquivo `pdfs/RelatorioSustentabilidade.pdf` continua no repositório.
- Entradas por viewport uma única vez, aproximadamente 1,92 s na hero e 2,08 s nos demais blocos. Redução de movimento, mudança dessa preferência durante a sessão, impressão, âncora direta e ausência de JavaScript mantêm o conteúdo acessível.
- Duas colunas acima de 1000 px e conteúdo empilhado abaixo desse ponto; pilares em três ou uma coluna e ícones reorganizados conforme o espaço. Títulos dos pilares têm palavras inteiras, corrigindo as quebras internas visíveis na captura do protótipo. Alturas se adaptam ao texto, sem cortes no mobile.
- Cinco fotos maiores foram convertidas para JPEG com proporções preservadas (8,77 MB para 1,54 MB); PNGs menores e os quatro SVGs originais foram mantidos. Conjunto novo de assets: aproximadamente 2,75 MB, com carregamento adiado fora da primeira tela.
- Banner revisado em 13/12/2026 a partir do componente [415:374](https://www.figma.com/design/g38Hue6OGg1N1CjtL0iol5/Jangadeiro?node-id=415-374), variante final `1083:631`. A foto é a mesma: o contexto entregava uma versão tratada de 1024 × 576 px, mas a imagem incorporada no Figma tem 1366 × 768 px. `download_assets` forneceu o original, salvo sem redução ou recompressão em `images/sustainability/banner-sustentabilidade.png` (2.021.643 bytes). O banner agora usa esse PNG; o JPEG anterior de 1024 px não é mais carregado. O recorte foi reproduzido no CSS a partir da transformação do preenchimento; exposição, contraste e saturação foram aproximados por filtros CSS, preservando o original. O arquivo de 1366 px ainda limita a nitidez em telas largas e de alta densidade; para uma melhora maior será necessária a foto original em resolução superior.
- Conferência desse banner em Chrome nas larguras 1920, 1456 (área útil de 1441 px, igual ao componente), 1440, 1024 e 390 px: original carregado em 1366 × 768 px, preenchimento sem bordas, título legível e sem link, sem transbordamento horizontal ou exceções JavaScript. Capturas desktop/intermediária/mobile inspecionadas e desktop comparado à referência do componente. Consultas MCP restritas a esse banner: contexto, interação, duas leituras de metadados da imagem e download dos assets, além de sessão/feedback; nenhuma alteração no Figma ou nas animações da página. Demais blocos não foram revalidados nesta correção.
- Validado em Chrome em 1440, 1920, 1280, 1200, 1024, 1001, 1000, 768, 390 e 320 px, sem imagens quebradas nem transbordamento do documento ou dos textos. Capturas desktop/intermediária/mobile inspecionadas. Conferidos onze disparos por scroll, estados finais, ausência de repetição, redução de movimento, menu por Enter, foco no relatório, resposta HTTP HEAD do PDF e fallback sem JavaScript; sem exceções JavaScript. Referências locais, IDs e dimensões dos SVGs verificados. Sem teste de envio de formulário ou Safari/Firefox.
- Figma: uma leitura inicial, uma consulta detalhada das interações e onze tentativas de obter estados finais. Dez estados finais foram recebidos; o nó `2451:1511` (Mudanças Climáticas) foi bloqueado pelo limite do plano informado pelo MCP. Não foram feitas novas chamadas após o bloqueio. Esse bloco foi implementado com texto, foto, dimensões e estrutura do contexto inicial; a comparação com sua variante final permanece em P18. O Figma não foi alterado.

## Progresso: Responsabilidade

- Página `/responsibility/` reconstruída a partir dos quatro prints do usuário e do detalhe de Energia, sem novas consultas ao MCP. Implementados hero com título centralizado, Upcycling com CleanChain, Gestão de Resíduos com CRC/IAPS, faixa de Energia com duas fotos e legendas, Nossas Pessoas, Stakeholders e faixa final de Diversidade e Inclusão / Conduta e Ética. Cabeçalho e rodapé compartilhados preservados, com indicação da página atual.
- O usuário confirmou explicitamente o texto de Energia: os dois parágrafos sobre descarte e coleta seletiva, seguidos pelo parágrafo sobre biomassa. A repetição em relação a Gestão de Resíduos foi mantida conforme essa definição; não substituir pelo texto anterior sobre energia elétrica por suposição.
- CSS isolado em `docs/css/responsibility/page.css` e comportamento em `docs/responsibility.js`. O CSS anterior `responsibility.css` e as faixas de `components/bars.css` não são mais carregados nessa página; ajustar o novo arquivo nas próximas revisões. Nenhuma mudança em CSS/JS compartilhado.
- Fotos de Upcycling e biomassa e os sete ícones necessários foram fornecidos em `docs/images/responsibility/`. PNGs originais preservados; as duas fotos usam variantes JPEG com dimensões mantidas, reduzindo aproximadamente 4,29 MB para 711 KB no carregamento. Os ícones PNG de 60 × 60 px são usados no tamanho previsto, sem ampliação; o raio usa o SVG original. O ícone extra de folha não faz parte da composição dos prints.
- Nomes dessa pasta padronizados em minúsculas, sem espaços ou acentos, separados por hífens: `foto-<assunto>` e `icone-<assunto>`. Exemplos: `foto-upcycling.jpg`, `foto-biomassa.jpg` e `icone-gestao-residuos.png`. Os PNGs originais das fotos têm o sufixo `-original`; extensões e conteúdo dos arquivos preservados. Referências da página atualizadas e verificadas após a renomeação.
- Equipe, fundo final e logos reutilizam arquivos existentes. A comparação final identificou que `images/biomass-fuel.webp`, usada provisoriamente em Eficiência operacional, difere da foto do print; a substituição pelo asset exato está registrada em P19.
- Teste de nova hero em 13/12/2026: a foto da fachada fornecida na raiz foi movida para `images/responsibility/foto-fachada-hero.jpg`, sem redução ou recompressão (2560 × 1706 px). Mantidas as alturas anteriores de 419 px no desktop e 320 px até 760 px, título e sobreposição escura. A classe `responsibility-hero-photo-facade` prioriza a base com `object-position: center 85%`; no mobile, a foto ocupa 160% da altura, ancorada embaixo, com posição horizontal de 35%, reduzindo o céu e enquadrando placa/entrada. A imagem antiga `images/responsibility-hero.webp` permanece intacta, conferida por SHA-256. Para reverter, restaurar esse `src` no HTML e retirar a classe da fachada e os atributos de dimensão próprios da nova foto. A troca é experimental, sem aprovação final do cliente.
- Nova hero conferida em Chrome a 1920, 1440, 1024, 761, 760, 390 e 320 px: foto carregada na resolução original, título dentro do banner, recorte sem bordas e sem rolagem horizontal. Capturas desktop/intermediária/mobile inspecionadas; arquivo servido com HTTP 200 e sem exceções JavaScript. Nenhuma consulta ao MCP e nenhuma mudança nas demais seções ou nas animações.
- Os botões Acesse não aparecem na referência fornecida. Os dois PDFs existentes permanecem acessíveis pelos títulos Diversidade e Inclusão e Conduta e Ética, com indicação acessível de PDF/nova aba, destaque ao hover e foco visível. Os três perfis sem destino do rodapé continuam em P07.
- Adaptação sem referência mobile: conteúdo em uma coluna até 1000 px, títulos antes das fotos na leitura, galeria de Energia em duas colunas com legendas que podem quebrar, ícones reduzidos para 44 px em telas estreitas e textos de 16 px. Alturas acompanham o conteúdo. As entradas preservam a duração de 1,8 s do comportamento anterior, agora uma vez por bloco, com suporte a redução de movimento, foco, impressão, âncora direta e ausência de JavaScript; os tempos do protótipo do Figma não foram consultados.
- Validado em Chrome em 1440, 1920, 1280, 1101, 1100, 1051, 1050, 1024, 1001, 1000, 768, 760, 390 e 320 px, sem transbordamento horizontal, textos cortados ou imagens quebradas. Capturas desktop/intermediária/mobile inspecionadas. Conferidos sete disparos por scroll sem repetição, redução de movimento inclusive alterada durante a sessão, menu por teclado e toque, foco visível nos PDFs, respostas HTTP HEAD dos dois documentos, âncora direta e fallback sem JavaScript. Referências locais, IDs, rodapé preservado e sintaxe do JS verificados; sem exceções JavaScript. Sem teste em Safari/Firefox, envio de formulário ou aprovação visual final do cliente.

## Progresso: Atendimento

- Página criada em `docs/atendimento/index.html` conforme o frame `1705:3683`. O MCP voltou a responder nesta tarefa em 11/12/2026; isso não confirma o saldo, o período de renovação ou a quantidade disponível de consultas.
- Implementados o fundo de tecido com gradiente, apresentação com título/divisor/texto animados, quatro cards e faixa final de suporte. Fotos e oito SVGs originais baixados para `docs/images/atendimento/`, sem URLs temporárias no código. O fundo PNG foi mantido no original (aproximadamente 1,78 MB); não houve substituição por imagem semelhante. Os ícones mantêm as dimensões próprias; o SVG de WhatsApp do hover é idêntico ao inicial e foi reutilizado.
- Cabeçalho existente reutilizado. Os dez HTMLs anteriores tiveram apenas o destino de Atendimento alterado para a nova rota local; na página nova, o item indica a página atual. O logo continua como acesso à Home e o dropdown de Portfólio segue pendente em P03/P17. Não houve alteração de CSS/JS compartilhado ou de conteúdo das outras páginas nessa tarefa. O frame de Atendimento termina na faixa de suporte e não contém o rodapé completo; esse encerramento foi preservado.
- Canais: Contato fábrica `(85) 4009-3196`, Pronta entrega `(85) 4009-3214`, Importados `(85) 4009-3220` e Outlet `(85) 4009-3230`. Todos possuem links `tel:` e `https://wa.me/55854009XXXX`. Os dois primeiros números já eram usados no mapa; o usuário confirmou expressamente os números de Importados e Outlet para WhatsApp. Nenhum botão ficou sem destino nessa página. Corrigido o erro de digitação “progamar” para “programar” na descrição da fábrica.
- Entrada de texto uma vez, no carregamento/primeira aparição, em aproximadamente 2,08 s; a referência usa MOUSE_ENTER e troca de variante. O estado final `1734:1167` foi consultado para recuperar os elementos ausentes na captura inicial. `get_motion_context` não trouxe trilhas nativas; a implementação CSS usa os estados e a duração de `get_interaction_context`, com interpretação do easing no navegador. Redução de movimento, inclusive ativada durante a sessão, impressão e ausência de JavaScript mantêm o texto visível.
- Hover dos botões consultado em `1655:3312`: fundo vermelho com transição de 300 ms, também aplicado ao foco. As instâncias preservam o rótulo Whatsapp e a ausência de seta, em vez do texto genérico do componente mestre. No mobile, os botões têm fundo vermelho desde o início e os telefones usam vermelho escuro para leitura; a preferência de maior contraste também recebe esse tratamento.
- Adaptação sem frame mobile confirmado: quatro colunas acima de 1300 px, duas até 761 px e uma a partir de 760 px; títulos e descrições completos, cards com altura que cresce conforme o texto, áreas de toque de pelo menos 44 px e foco visível. Estilos limitados a `contact.css`, comportamento a `atendimento.js`, sem biblioteca ou etapa de build.
- Validado em Chrome em 1440, 1920, 1366, 1301, 1300, 1200, 1051, 1050, 1024, 768, 761, 760, 390 e 320 px, sem rolagem horizontal indevida, texto cortado ou imagem quebrada. Capturas desktop/intermediária/mobile inspecionadas; conferidos slots e geometria efetiva de cada SVG, quatro pares de URLs, sequência de foco, menu por Enter e toque, término da animação sem repetição, mudança de redução de movimento e fallback do texto sem JavaScript. Referências locais, IDs, sintaxe do JS e os dez caminhos relativos de cabeçalhos verificados; navegação real de Activewear para Atendimento conferida. Sem exceções JavaScript na página. Não foram enviadas mensagens, feitas ligações ou confirmada a disponibilidade das contas de WhatsApp; sem validação em Safari/Firefox ou aprovação final do cliente.
- Consultas de design: três contextos específicos, duas leituras de interações e uma consulta pontual de animação, além da sessão e leitura de instruções. Nenhuma consulta ampla ao arquivo ou alteração no Figma. As pendências P18 e P19 de outras páginas permanecem fora deste escopo.

## Progresso: navegação Portfólio e Home

- Os dez cabeçalhos ativos usam Portfólio como botão de divulgação das cinco linhas, na ordem Activewear, Athleisure, Underwear, Casual e Beachwear. Links relativos resolvem para cada página específica, inclusive nos produtos; a linha atual recebe `aria-current`. Home foi adicionado às nove páginas internas, preservando o logotipo como acesso à inicial em todas elas.
- Visual baseado nos prints fornecidos e nas interações já registradas do Figma, sem novas consultas ao MCP. Lista branca vertical, texto vermelho, abertura por hover de mouse no desktop ou clique. Clique mantém a lista aberta; novo clique, clique fora, saída do foco ou Escape fecham. Enter/Espaço acionam o botão; setas/Home/End percorrem as opções. Escape devolve foco ao botão. `aria-expanded`, `aria-controls` e `hidden` acompanham o estado, sem simular menu de aplicação com roles inadequados.
- Alterações compartilhadas em `header.css` e `main.js`. Cabeçalho desktop de 80 px com logo de 187 × 50 px, conforme referência; em mobile o submenu ocupa o fluxo do menu, com alvos de 44 px e rolagem vertical quando necessário. Mantidos os breakpoints de navegação e os demais comportamentos do site.
- A antiga `docs/products/index.html` foi movida integralmente para `archive/products/index.html`, fora de `docs/`. Seus estilos/assets continuam disponíveis no repositório. Para restaurar, recolocar esse HTML em `docs/products/index.html` e revisar o cabeçalho arquivado antes de voltar a conectá-lo à navegação. A rota antiga não tem mais uma página pública de portfólio; configuração de eventuais redirecionamentos depende da hospedagem.
- Validados os dez cabeçalhos em Chrome em 1440, 1280, 1051, 1024, 390 e 320 px: sem transbordamento dos links e botões, cinco destinos corretos, Home apenas nas internas, abertura/fechamento por clique, hover, foco, setas, Escape e clique fora. Navegação de Casual para Activewear conferida. Captura desktop inspecionada; sintaxe do JS e referências locais verificadas. P03 e P09 resolvidas; as chamadas de estamparia/especialista de P17 foram resolvidas posteriormente. Os registros anteriores que citam a página pública de portfólio ou dropdown pendente são históricos.

## Progresso: padronização dos cards de Fibras

- Activewear, Athleisure, Underwear, Casual e Beachwear usam um único padrão em `docs/css/products/product-line.css`. Removidas as exceções de títulos, parágrafos e altura mínima nos CSSs individuais. Fotos, ícones, conteúdo e os estilos de Gramaturas/Aplicações foram preservados.
- Títulos com peso 600, entre 16 e 20 px conforme a largura do próprio card, entrelinha 1,5 e sem espaçamento extra entre letras. “Algodão - Viscose - Modal” fica em uma linha nas larguras verificadas de 1024 px para cima e em 390 px. Em espaços insuficientes, como 320 px ou as três colunas em 761 px, a quebra continua permitida; não usar nowrap, corte ou reticências para forçar o encaixe.
- Parágrafos de todas as linhas em 16 px / 28,8 px, conforme o padrão anterior de Activewear, com 12 px após o título. Retiradas as alturas mínimas de 222/189 px. A altura da região cinza acompanha o conteúdo; cards da mesma fileira alinham a base e, em uma coluna, cada card tem altura natural. Isso substitui os parágrafos menores e a sobra excessiva de espaço das implementações anteriores.
- Conferidos os 15 cards em Chrome nas larguras 1440, 1920, 1280, 1200, 1024, 761, 760, 390 e 320 px: tipografia computada idêntica entre as cinco páginas na mesma largura, texto sem transbordamento, imagens carregadas e alturas naturais em mobile. Capturas de Activewear e Athleisure em desktop/mobile inspecionadas. Nenhuma consulta ao MCP; referências foram os prints e a orientação do usuário. Sem validação em Safari/Firefox ou aprovação do cliente.

### Tipografia de Gramaturas

- Os títulos e as descrições dos 15 cards de Gramaturas compartilham o mesmo bloco CSS de Fibras: títulos responsivos de 16–20 px, peso 600 e entrelinha 1,5; parágrafos de 16 px / 28,8 px, com os mesmos espaçamentos. Removida a exceção de título de Underwear. Os cards de Gramaturas também são contêineres de tamanho para aplicar a mesma escala de fonte pela largura do card.
- Destaques manuscritos `.line-script`, fotos, recortes, alturas e detalhes expansíveis de gramatura mantidos. A regra compartilhada exclui explicitamente os parágrafos decorativos para preservar esse destaque.
- Conferidos os estilos computados de Gramaturas contra Fibras em todas as cinco linhas e nas larguras 1440, 1920, 1280, 1200, 1024, 761, 760, 390 e 320 px: títulos e descrições equivalentes e sem transbordamento. Destaques manuscritos preservados em 36 px; abertura e fechamento dos detalhes por Enter/Escape conferidos. Sem novas consultas ao MCP.

### Interação dos cards informativos de Gramaturas

- Removido o rótulo visível “Gramaturas +” dos 15 cards. O `summary` nativo fica transparente sobre toda a foto, com nome acessível preservado: mouse revela o card informativo ao entrar e fecha ao sair; toque abre/fecha e tocar fora fecha o card. Abrir outra gramatura por toque fecha a anterior.
- Teclado: Tab alcança a foto com contorno de foco, Enter/Espaço alternam o detalhe e Escape fecha mantendo o foco. A mudança é isolada de Tecnologias Flex em `product-line.js`. Os SVGs informativos e seu conteúdo foram preservados; o balão pode ultrapassar a foto em colunas estreitas para evitar corte. Cada foto ampliada fica dentro de `.weight-photo-viewport`, com recorte e cantos arredondados limitados à área da foto; o detalhe é uma camada irmã, fora desse recorte.
- Verificados os 15 cards nas cinco linhas, em Chrome a 1440, 1024, 761, 390 e 320 px: área de acionamento igual à foto, nenhum texto de botão visível, hover/saída, Enter/Escape e balões dentro da largura da tela. Conferidos toque repetido, fechamento fora e funcionamento das Tecnologias Flex em cada página. Nenhuma nova consulta ao MCP; comportamento definido pela orientação do usuário.
- Correção de transbordamento em 13/12/2026: a liberação de espaço dos balões havia deixado as fotos de Gramaturas escaparem dos cards. A camada própria de recorte corrige os 15 cards, preservando os enquadramentos de cada linha. Conferidas todas as fotos dos cards de Fibras, Gramaturas e Aplicações nas cinco páginas em Chrome, nas larguras 1920, 1440, 1024, 761, 760, 390 e 320 px: sem vazamento das fotos ou rolagem horizontal da página. Capturas de Activewear e Beachwear em desktop, Activewear em largura intermediária e Athleisure em mobile inspecionadas. Hover, Enter/Escape e toque dos detalhes reconferidos nas cinco linhas. Sem novas consultas ao MCP; Safari/Firefox não validados nesta correção.

### Aplicações sem controles visíveis e destaque de Benefício

- Removidos os botões de setas das faixas de Aplicações de Athleisure e Casual; barra nativa ocultada com `scrollbar-width: none` e seletor WebKit. O contêiner continua com rolagem horizontal. As demais linhas mantêm suas grades, sem conversão desnecessária em carrossel.
- Arraste por mouse implementado em `product-line.js`, com limiar de movimento, captura do ponteiro e cursor de arraste; o snap é suspenso apenas durante o gesto. Deslize por toque e trackpad permanecem nativos, sem bloquear a rolagem vertical. Faixas continuam focáveis e aceitam setas, Home e End pelo teclado. A lógica não depende mais de botões de anterior/próximo.
- As 45 ocorrências de “Benefício:” em Tecnologias Flex receberam a classe compartilhada `line-tech-benefit`, na cor coral `#ec8476` e peso 500, conforme o contexto de Activewear já salvo do Figma. Texto restante preservado. Sem novas consultas ao MCP.
- Verificados no Chrome os destaques das cinco páginas e a ausência dos controles antigos. Athleisure/Casual conferidos em 1440, 1024 e 390 px com arraste real de mouse, deslize de toque e acesso ao começo/fim por teclado. Alterações limitadas aos HTMLs dos produtos, CSS compartilhado de produtos e comportamento das faixas.

### Enquadramento das heros de produtos

- Ajustado em 13/12/2026 para evitar o corte das cabeças em desktop. O cabeçalho permanece no fluxo e não sobrepõe o banner no carregamento; o corte vinha do `background-size: cover` com alinhamento vertical centralizado ou a 25%, agravado pelo zoom inicial. Acima de 760 px, a base compartilhada alinha a foto no topo e usa `transform-origin: 70% top`, preservando o topo durante a animação. Athleisure usa `--line-hero-position-y: 15%` e Underwear `10%`, conforme suas fotos mais altas; Activewear, Casual e Beachwear usam `0%`. Removidas as regras antigas de 25% de Casual/Beachwear/Underwear.
- Alturas, textos, gradientes e imagens mantidos. Até 760 px, o enquadramento anterior `65% center` e a origem central da animação permanecem. Conferidas as cinco páginas em Chrome a 2560, 1920, 1440, 1024, 761, 760, 390 e 320 px: sem sobreposição inicial do header, transbordamento horizontal ou texto cortado. Capturas das cinco heros desktop e amostras intermediária/mobile inspecionadas; zoom e entrada dos textos verificados nas cinco linhas, incluindo estado intermediário e final.
- Limite de Casual: o arquivo original do Figma também tem 1440 × 586 px e o cabelo já começa na borda superior. O alinhamento no topo remove o corte adicional do layout, mas não cria margem que não existe na foto. Para dar mais respiro nessa linha, será necessária uma versão com mais área acima das pessoas (P20). Consultas MCP limitadas à sessão e ao download dos assets da foto `1727:1063`; nenhum asset substituído ou design alterado.

### Destinos das chamadas de produtos

- Definidos pelo usuário em 13/12/2026 para Activewear, Athleisure, Underwear, Casual e Beachwear. “Conhecer estampas” abre `../../pdfs/conhecer-estampas-jangadeiro.pdf` em nova aba. O PDF fornecido foi movido da raiz para `docs/pdfs/`, com conteúdo preservado por conferência SHA-256, sem substituir o antigo `Estamparia.pdf`.
- “Falar com um especialista” abre `https://wa.me/558540093196`, contato Nordeste `(85) 4009-3196`, em nova aba. Os dez elementos agora são links nativos, com indicação acessível de nova aba, `rel="noopener noreferrer"` e foco visível compartilhado. P17 concluída em `PENDENCIAS.txt`.
- Conferidas as cinco páginas de produtos e Sustentabilidade no Chrome em 1440, 1024 e 390 px: destinos corretos, botões sem transbordamento, acesso por Tab com foco visível e título Sustentabilidade sem link. Capturas da chamada final em desktop/mobile inspecionadas. PDF servido com HTTP 200, tipo `application/pdf`, tamanho e assinatura válidos. Conferidos os atributos de abertura em nova aba; o WhatsApp não foi acessado durante a validação. Nenhuma nova consulta ao MCP.

## Rotina de validação sugerida

- Comparar com o Figma na largura da referência desktop; para produtos, 1440 px.
- Conferir uma largura intermediária, por exemplo 1024 px, e mobile em 390 px, com uma checagem adicional em 320 px para transbordamentos. São larguras de verificação propostas, não frames mobile confirmados.
- Conferir recortes das imagens, quebras de texto, tipografia, espaçamentos e rolagem horizontal. Verificar também perto dos breakpoints afetados: o código atual usa 1200/860 px em vários blocos e 1050 px no menu, entre outros.
- Verificar links entre páginas, âncoras, menu mobile, teclado/foco e estados de toque/hover. Testar carrossel e mapa quando afetados.
- Alterações globais exigem conferir as quatro páginas existentes e as novas páginas que as utilizarem.
- Registrar separadamente: implementação concluída, larguras e interações verificadas, limitações e aprovação visual do cliente. Não marcar uma etapa como verificada apenas porque o código foi escrito.
