# Orientações de desenvolvimento

## Contexto e referência

- Site institucional Jangadeiro Têxtil em português. Consulte o README para execução, mapa de páginas, frames e pendências.
- O design aprovado do Figma orienta o resultado visual. O código existente é uma base técnica que pode evoluir; não imponha composições antigas às páginas novas.
- Diferencie observação confirmada, proposta de implementação e decisão pendente. Não trate todo frame encontrado como versão final aprovada.

## Implementação

- Mantenha HTML, CSS e JavaScript puro na estrutura atual. Não introduza framework, biblioteca ou etapa de build sem necessidade concreta no escopo solicitado.
- `docs/` é a raiz pública do site, não a pasta de documentação do projeto. Preserve caminhos relativos nas páginas internas.
- Use `docs/css/style.css` para a base global; `header.css`, `footer.css` e `components/` para padrões compartilhados; as pastas de página para estilos específicos.
- Reutilize `.section-grid-2`, `.section-media`, `.section-white` e as classes de `components/bars.css` quando a composição corresponder ao design. Crie novos padrões compartilhados quando necessário.
- Para as cinco linhas de produto, desenvolva uma base comum de layout e comportamento, com conteúdo e variações por linha. A separação entre dados e HTML deve ser escolhida na primeira implementação, sem pressupor um framework.
- Prefira classes descritivas e estilos limitados ao componente ou à página. Evite novos estilos inline, regras globais amplas e sucessivos overrides para resolver um problema local.
- Verifique a cascata antes de alterar `.container` ou tipografia global. Centralize valores recorrentes quando confirmados pelo design, sem consolidar cores ou fontes apenas por semelhança.
- Mantenha JavaScript tolerante à ausência de elementos nas outras páginas. Preserve os atributos `data-*`, IDs e estados ARIA usados nas interações.
- Cabeçalho e rodapé estão repetidos nos quatro HTMLs atuais: mantenha consistência entre as páginas ao modificá-los, respeitando diferenças intencionais de navegação.
- Preserve o contrato do formulário com `docs/enviar.php`: nomes dos campos, envio multipart, Turnstile, feedback e anexo PDF. Não exponha credenciais nem envie mensagens reais para validar uma alteração visual.
- Mantenha arquivos em UTF-8 e textos em português. Evite renomear assets existentes sem atualizar suas referências.

## Figma e economia de consultas

- Reaproveite contexto e especificações já disponíveis antes de consultar o MCP. Use os links específicos do README.
- Consulte apenas os frames ou detalhes necessários à tarefa. Para produtos, estabeleça uma página de referência e consulte diferenças nas demais.
- Antes de uma consulta ampla, informe o escopo e o volume previsto; se for necessário ampliar significativamente, avise antes de prosseguir.
- Siga os pré-requisitos das ferramentas e skills do Figma. Não presuma que uma chamada retornará todas as informações ou que a cota disponível é conhecida.
- Capturas anteriores omitiram conteúdo de algumas instâncias. Uma área em branco na captura não confirma ausência de conteúdo no design.
- Não fixe a largura do site em 1440 px: essa é a referência desktop observada. Se não houver referência mobile confirmada, adapte a composição e registre as decisões.
- Nesta fase, as tarefas de desenvolvimento usam o Figma como referência de leitura; alterações no design dependem de solicitação do usuário.

## Validação e continuidade

- Para mudanças visuais, compare com a referência na largura do frame e confira uma largura intermediária e mobile; veja a rotina sugerida no README.
- Verifique recortes de imagem, quebras de texto, espaçamentos, navegação, foco, estados interativos e ausência de rolagem horizontal indevida. Conteúdo essencial deve continuar acessível em telas de toque.
- Ao alterar CSS ou JavaScript compartilhado, confira as páginas afetadas. Não declare envio de email validado a partir de uma prévia estática.
- Use verificações proporcionais à mudança. Não adicione testes que apenas repitam a implementação nem infraestrutura de testes para uma alteração simples.
- Ao concluir, atualize no README o estado das páginas, decisões duráveis e pendências relevantes. Informe o que foi efetivamente validado e as limitações; não marque uma página como aprovada pelo cliente sem confirmação.
