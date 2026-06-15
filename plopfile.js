module.exports = function (plop) {
  plop.setGenerator("component", {
    description: "Cria um novo componente",
    prompts: [
      {
        type: "list",
        name: "level",
        message: "Qual o nível atômico?",
        choices: ["atoms", "molecules", "organisms"],
      },
      {
        type: "input",
        name: "name",
        message: "Nome do componente (PascalCase):",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/components/{{level}}/{{pascalCase name}}/index.tsx",
        templateFile: "plop-templates/component/index.tsx.hbs",
      },
      {
        type: "add",
        path: "src/components/{{level}}/{{pascalCase name}}/styles.tsx",
        templateFile: "plop-templates/component/styles.tsx.hbs",
      },
    ],
  });
};
