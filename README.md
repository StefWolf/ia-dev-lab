# ia-dev-lab

O projeto trata-se de uma pequena API para um servidor local que integrada à uma aplicação no Unity 3D para realizar armazenamento e gestão de players conectados em uma rede multiusuário local. 

## Instruções: 

Rode o sistema com o segundo comando logo abaixo na porta 7777 (verificar o index.ts), ao rodar, no seu projeto Unity, crie um script para chamar via websocket a API localizada inicialmente no ip local 127.0.0.1. Tanto o servidor quanto o projeto Unity precisam inicialmente estar na mesma máquina. 

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.2.18. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.
