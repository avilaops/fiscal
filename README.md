# Avila Fiscal

Console fiscal e aduaneiro independente de clientes. HTML5, CSS3 e JavaScript puro, sem build ou dependências.

## Executar
Abra `index.html` no navegador ou sirva a pasta via servidor HTTP estático.

## Escopo inicial
15 telas, navegação por hash, tema claro/escuro, filtros, importação e exportação JSON, armazenamento local e calculadora simples. Importações JSON aceitam arrays de linhas na ordem das colunas da tela. O portal de formulários aponta para a Receita Federal.

## Limites
Protótipo frontend. Não há backend, autenticação, integração governamental, validação jurídica ou motor tributário real. Não inserir dados fiscais confidenciais no laboratório. O repositório é público; não versionar certificados, credenciais ou documentos reais.

## v0.2 — Workspace
Controle de colunas persistente, densidade, ordenação, edição e exclusão de registros locais, laboratório de comparação manual de tributos, exportação de minutas internas e histórico local de atividades. A atividade local não constitui trilha de auditoria inviolável. Não há transmissão oficial de requerimentos.

## v0.3 — Ferramentas especializadas
Todos os 15 módulos receberam ferramentas próprias: mapa de navegação, leitura local XML NF-e/CT-e com deduplicação por chave, editor experimental de regras, comparação em lote, triagem de recuperação, simulador manual de importação, validação de formato NCM, conferência aritmética AFRMM, checklist de requerimentos, biblioteca de fontes, controles de compliance, inventário de conectores, desenho de workflows, validação de JSON e exportação de configurações. Nenhuma ferramenta certifica documentos, determina enquadramento legal ou transmite informações ao governo. Use apenas dados sintéticos. O estado local não é um banco de produção.

## v0.4 — Validação e testes
Núcleo compartilhado `assets/js/core.js`, validação de estrutura, deduplicação, proteção de importação JSON contra troca de rota, limites de arquivo e testes unitários. Abra `tests/core.html` para reproduzir os 13 testes sem instalar dependências. Testes de integração no navegador ainda pendentes. Não utilizar dados reais.

## v0.5 — Laboratórios
Análise estrutural de SPED TXT, execução aritmética de regras experimentais com vigência inicial, prévia de workflows e busca de módulos. Abra `tests/lab.html` para reproduzir os dez testes adicionais. Não substitui o PVA, não verifica leiautes oficiais, não apura tributos legalmente e não executa workflows externos. A validação de interface completa permanece pendente.

## v0.6 — Operações internas
Laboratório DI/DUIMP com JSON próprio (não oficial), conciliação por referência e gestão local de dossiês. Testes em `tests/ops.html`. Contratos preliminares em `docs/api-contracts.md`; não existem endpoints ativos. Dados sintéticos exclusivamente.
