# .claude/rules/RULESDATAS.md
# Aplica-se a: datas/

- Ao criar a nova entidade, deve-se criar o Type dela com o nome da entidade + data em camelCase. Por exemplo: typeData
- A Entidade sempre deve herdar de EntityBase, que é a interface base para todas as entidades.
- A Entidade deve ter uma propriedade chamada entityType, que é do tipo do enum entityType sobrescrito da base, e deve ser inicializada com o valor correspondente à entidade criada, ou seja, o enum entityType deve criar um novo campo em cada nova entidade criada, com o nome da entidade em Caps Lock (Maiúsculo). Por exemplo: EntityType.CLASSDATA
- A Classe da entidade deve ser criada com o nome da entidade em PascalCase. Por exemplo: ClassData
- Os métodos da entidade devem ser criados com o nome em camelCase. Por exemplo: methodData
- Deve haver os principais métodos de CRUD (Create, Read, Update, Delete) na entidade, com os nomes: createData, readData, updateData e deleteData.
- Ao criar a nova entidade, deve ser criado um arquivo de teste unitário para a entidade, com o nome da entidade + .test.ts. Por exemplo: classData.test.ts no diretório tests/ com o conteúdo do teste unitário da entidade criada. 

