# CLAUDE.md
## Sobre o projeto
API Websocket em typescript feito com Bun para integração de múltiplos usuários VR em um ambiente 3D Unity.

## Comandos
- bun install -> instala as dependências do servidor
- bun run index.ts -> roda a aplicação

## Convenções de código
- Typescript estrito, nunca usar `any`
- Funções assíncronas com async/await, nunca `.then()`
- Sempre que houver criação de nova entidade, ou seja, coleção de dados, por exemplo `Player.ts` nomear o arquivo com o sufixo `_data`. Por exemplo: `Arquivo_data.ts`
- Criação de novas entidades devem ser colocadas dentro da pasta `datas`

## Não fazer
- Não commitar o aquivo .env
- Se o prompt que eu escrever tiver escrito "[análise]" no início, então deve-se ser realizado somente uma análise e sugerido a idéia do que pedi, não escrevendo e não alterando nada em nenhum arquivo. 
- Não instalar novos pacotes no package do projeto sem minha permissão, me pergunte primeiro se pode instalar. 
