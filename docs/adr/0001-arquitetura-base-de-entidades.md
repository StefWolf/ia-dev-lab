# 0001 - Arquitetura base para entidades de dados (EntityBase)

## Status
Aceito

## Contexto
O projeto define, em `.claude/rules/RULESDATAS.md`, que toda entidade criada dentro da pasta `datas/` deve expor os métodos principais de CRUD (`createData`, `readData`, `updateData`, `deleteData`). Até o momento, cada entidade implementa esses métodos de forma independente, sem um contrato comum que garanta a consistência de assinaturas entre elas nem uma forma padronizada de identificar de qual tipo de entidade se trata em tempo de execução.

Conforme o número de entidades cresce, essa falta de um contrato compartilhado tende a gerar:
- Divergência de assinaturas dos métodos CRUD entre entidades diferentes.
- Dificuldade em identificar programaticamente o tipo de uma entidade (por exemplo, ao percorrer uma coleção heterogênea de entidades).
- Ausência de garantias em tempo de compilação (TypeScript estrito) de que uma nova entidade implementa corretamente o conjunto mínimo de operações esperado.

## Decisão
Toda nova entidade criada em `datas/` deve herdar (implementar) uma interface base chamada `EntityBase`.

`EntityBase` deve conter:
1. As assinaturas dos métodos CRUD que podem ser sobrescritos por cada entidade concreta:
   - `createData`
   - `readData`
   - `updateData`
   - `deleteData`
2. Uma propriedade tipada por um enum específico chamado `entityType`, que identifica de forma única qual tipo de entidade aquela instância representa.

O enum `entityType` deve conter um valor para cada entidade concreta existente no projeto, permitindo identificação em tempo de execução e checagem exaustiva em tempo de compilação (TypeScript estrito, sem uso de `any`).

Toda nova entidade deve, portanto:
- Implementar `EntityBase`.
- Sobrescrever os métodos CRUD conforme sua necessidade específica.
- Definir seu próprio valor de `entityType` a partir do enum compartilhado.

## Consequências

### Positivas
- Contrato único e consistente para o CRUD de todas as entidades, reforçado pelo compilador TypeScript.
- Identificação padronizada e type-safe do tipo de uma entidade em tempo de execução, útil para lógica que lida com coleções heterogêneas de entidades.
- Facilita a extensão do sistema: novas entidades seguem um molde já validado.

### Negativas / Trade-offs
- Toda nova entidade passa a ter uma dependência direta de `EntityBase` e do enum `entityType`, exigindo que este seja atualizado a cada nova entidade criada.
- Acoplamento entre entidades e um contrato central: mudanças em `EntityBase` podem impactar todas as entidades existentes.
