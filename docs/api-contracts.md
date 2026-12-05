# Contratos propostos — Avila Fiscal v0.6

Status: especificação preliminar, sem servidor ou endpoints ativos. Todos os exemplos são sintéticos. Não representa contratos oficiais da Receita Federal ou Siscomex.

## Convenções
JSON UTF-8, datas ISO YYYY-MM-DD, valores BRL em números decimais com duas casas (produção deve usar decimais exatos ou centavos inteiros). Limite de upload proposto: 10 MiB. Identificadores são internos. Erros propostos: 400 formato, 409 duplicidade conflitante, 413 tamanho, 422 validação, 401/403 autenticação/autorização.

| Método e rota proposta | Entrada | Saída |
|---|---|---|
| POST /api/v1/declarations/validate | array de declarações internas | declarações normalizadas |
| POST /api/v1/reconciliations | objeto {previsto,realizado} | array de comparações |
| POST /api/v1/dossiers | título, categoria, evidências, observações | dossiê em Rascunho |
| GET /api/v1/dossiers | filtros e paginação | lista de dossiês |
| POST /api/v1/dossiers/{id}/transition | estado pretendido, versão esperada | dossiê atualizado |

Exemplo de declaração interna:
```json
[{"id":"TESTE-001","tipo":"DUIMP","data":"2026-01-01","itens":[{"sku":"TESTE","ncm":"95069100","quantidade":2,"valorBRL":100}]}]
```

Conciliação: cada lista contém objetos {referencia: string, valor: number}; referências únicas por lista. Ausência é null, não zero. Diferença = realizado - previsto.

Dossiês: Rascunho → Em revisão → Revisado internamente → Arquivado. A revisão exige referências de evidência; sua mera existência não comprova validade.

## Antes da produção
Implementar autenticação, autorização por recurso, persistência transacional, controle de concorrência, logs protegidos, idempotência, proteção de segredos, limites e validação no servidor. Confirmar mapeamentos oficiais de DI/DUIMP e permissões antes de qualquer integração. Nenhuma credencial no frontend.