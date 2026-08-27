# .claude/rules/RULESCONTROLLER.md
# Aplica-se a: controllers/

- Deve-se criar a Classe do Controller com o nome da entidade + Controller em PascalCase. Por exemplo: ClassDataController
- Deve-se herdar do novo Controller criado de ControllerBase, que é a interface base para todos os Controllers.
- Só é permitido criar um Controller para uma entidade que exista no projeto, ou seja, não é permitido criar um Controller para uma entidade que não exista.
