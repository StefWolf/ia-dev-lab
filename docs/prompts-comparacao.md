Ao criar um prompt generalista para o teste, eu tinha decidido usar: "Agora crie uma entidade player VR que é o player em realidade virtual com atributos deles" porém apesar de eu ter tentado deixar genérica, ela acabou seguindo as regras que já tinha estabelecido no CLAUDE.md e no RULESDATAS, e nisso, não houve problemas críticos no que pedi para criar, ela só esqueceu uma coisa ou outra que foram detalhes que não especifiquei, como: existir atributo de posição e rotação separado de cabeça e de mão esquerda e mão direita do usuário. 

Então eu decidir ser radical e pedi para: "agora crie o sistema de conexão websocket"

OBSERVAÇÕES DO PRIMEIRO PROMPT:

1. No prompt curto ele gerou um arquivo extra para logs de cliente e servidor, sem eu pedir ainda. 
2. Ele criou um método novo no mesmo arquivo do Entity do player mas fora do entity para utilizar no WebSocketManager, deixando o entity maior e tendo mais responsabilidades do que deveria.
3. Ele colocou todo o sistema em um único arquivo, o WebSocketManager, deixando mais confuso e poluído visualmente, deveria ser melhor distribuído. 
4. Ele pegou o PlayerData ao invez de pegar a herança dele que é a entidade base e usou ela como única referencia de entidade que vai propagar na rede. 

Novo Prompt: 

Agora crie o sistema de conexão websocket do sistema dentro da pasta websocket, para isso, preciso que divida inicialmente entre esses arquivos que devem ser criados nessa mesma pasta:
- WebSocketManager: O coração do sistema, deve captar novas mensagens vinda da rede e dividir em três categorias: join (entrada na rede), update (atualização constante na rede) e leave (ao sair na rede). Tanto o tipo join quanto o leave devem ter um console.log indicando que eles foram acionados e o id da entidade que causou isso. 
- WebSocketController: Possui os métodos handleJoin(), handleUpdate() e handleLeave() que serão usadas no WebSocketManager. ambos pegando como parametro a menssagem vinda da rede. essa mensagem é do Type SocketData que deve ser um arquivo novo criado no mesmo diretório e tenha esse type SocketData e nela contém por enquanto somente a {typeEntity: string} até que eu decida como expandir essa parte, então por enquanto se limite somente a isso. 

Obervações: 
1. Todos os três métodos do WebSoketController: handleJoin(), handleUpdate() e handleLeave(), devem passar por uma case o tipo entityType que identifique qual valor no enum EntityType tem o mesmo nome do typentity do type SocketData. Dependendo do caso. Caso seja o player (PLAYERDATA) então siga as especificações de acordo com cada método: no join deve criar um novo player caso não exista, no update deve atualizar todas as informações de todos os players para a rede, no leave deve excluir um player da lista. 
2. No WebSocketController você nunca cria um novo PlayerData ou qualquer tipo de entidade, você se baseia no EntityBase, sempre.
3. Pode ser utilizado o ClientMessage e ServerMessage do arquivo messages para classificar o tipo de mensagem que está sendo levado e escutado no WebSockeManager. 


OBSERVAÇÕES DO SEGUNDO PROMPT:
1. Dividiu as tarefas do jeito que eu queria para eu planejar de forma mais organizada e ergonômica
2. Foi muito mais rápido captar e compreender todo o escopo que ele gerou já que foi de acordo com o passo a passo da lógica que imaginei 

COMPARAÇÃO ENTRE OS 2 PROMPTS (Sobre diferenças observadas): 

1.O primeiro prompt levou a IA a tomar decisões por conta própria (como criar um arquivo extra de logs e um método solto fora do Entity), enquanto o segundo respeitou o escopo que eu defini e não adicionou nada além do pedido.

2.No primeiro caso o sistema ficou concentrado em um único arquivo (o WebSocketManager), poluído e difícil de ler, já no segundo a divisão de tarefas veio organizada e ergonômica, do jeito que eu precisava para planejar.

3.O primeiro prompt gerou escolhas de arquitetura equivocadas — como usar o PlayerData em vez da entidade base herdada como referência de propagação na rede — e o segundo seguiu a lógica de herança e o passo a passo que eu tinha imaginado.

4.A compreensão do resultado foi muito mais rápida no segundo prompt, porque o código acompanhou a sequência lógica que eu esperava, ao contrário do primeiro, que exigiu mais esforço para entender o que a IA havia montado.

5.No geral, o segundo prompt produziu um sistema mais coeso, com responsabilidades melhor distribuídas, enquanto o primeiro sobrecarregou o Entity e centralizou funções que deveriam estar separadas.
