# 0002 - Arquitetura de Controllers para entidades (ControllerBase)

## Status
Aceito

## Contexto
A [0001](0001-arquitetura-base-de-entidades.md) estabeleceu que toda entidade em `datas/` implementa `EntityBase`, garantindo um contrato comum de CRUD (`createData`, `readData`, `updateData`, `deleteData`) e uma forma padronizada de identificação via `entityType`.

Com a introdução da camada de conexão WebSocket, surgiu a necessidade de uma camada intermediária entre o transporte (mensagens da rede) e as entidades: um Controller por entidade, responsável por orquestrar o acesso à entidade correspondente. Essa camada foi formalizada em `.claude/rules/RULESCONTROLLER.md`, que define:

- O nome da classe do Controller deve ser o nome da entidade + `Controller`, em PascalCase (ex.: `ClassDataController`).
- Todo Controller deve herdar de `ControllerBase`, a interface base para todos os Controllers.
- Só é permitido criar um Controller para uma entidade que já exista no projeto — não é possível criar um Controller "órfão", sem entidade correspondente.

Adicionalmente, ficou decidido que a criação de Controllers deixa de ser um passo manual e independente: ela passa a ser automática e acoplada à criação de uma nova entidade.

## Decisão
1. Toda nova entidade criada em `datas/` (implementando `EntityBase`) passa a gerar automaticamente, no mesmo momento, seu Controller correspondente em `controllers/`, nomeado `<NomeDaEntidade>Controller`.
2. Esse Controller implementa `ControllerBase<T>` (ver [src/controller/ControllerBase.ts](../../src/controller/ControllerBase.ts)), expondo o mesmo conjunto de métodos CRUD da entidade: `createData`, `readData`, `updateData` e `deleteData`.
3. Cada método CRUD do Controller sincroniza diretamente com o método CRUD equivalente da entidade (via o atributo `entity: EntityBase<T>` de `ControllerBase`) — ou seja, o Controller não reimplementa lógica de persistência própria, apenas delega para a entidade que ele encapsula.
4. Não é permitido existir um Controller para uma entidade inexistente: a existência do Controller está sempre condicionada à existência prévia (ou simultânea) da entidade que ele representa.

## Consequências

### Positivas
- Todo par entidade/Controller nasce consistente: não há risco de uma entidade ficar sem sua camada de orquestração, nem de um Controller ficar "órfão".
- A delegação direta ao `EntityBase` mantém o Controller como uma camada fina, sem duplicar regras de persistência já garantidas pela entidade.
- Camadas superiores (como o `WebSocketController` que despacha por `entityType`) podem depender de um contrato previsível (`ControllerBase<T>`) para qualquer entidade do sistema.

### Negativas / Trade-offs
- Gera boilerplate: cada nova entidade implica, obrigatoriamente, um novo arquivo de Controller, mesmo quando toda a lógica é apenas delegação 1:1.
- Se um Controller precisar de lógica além de simples delegação (validações, regras de negócio específicas), essa sincronização direta com o CRUD da entidade deixa de ser suficiente, exigindo revisão desta decisão.
