 API de Gerenciamento de Biblioteca

Este projeto consiste em uma **API REST** desenvolvida em **TypeScript** com o objetivo de gerenciar uma biblioteca, permitindo operações de **CRUD (Create, Read, Update e Delete)** em múltiplas entidades, bem como a aplicação de **regras de negócio** específicas do domínio.

O projeto foi desenvolvido de forma **individual**, conforme solicitado nas instruções da disciplina.


 Tecnologias Utilizadas

* Node.js
* TypeScript
* Express
* TypeORM
* Banco de dados relacional (ex: MySQL / PostgreSQL)
* Postman / Insomnia (para testes de rotas)


 Estrutura do Projeto

```
├── src
│   ├── controller   # Controladores (rotas da API)
│   ├── service      # Regras de negócio
│   ├── entity       # Entidades do banco de dados
│   ├── repository   # Repositórios (acesso a dados)
│   └── data-source.ts / ormconfig.json
├── package.json
├── tsconfig.json
└── README.md
```



 Funcionalidades

A API implementa um **CRUD completo** para **5 entidades**, permitindo:

* Criação de registros
* Consulta individual e listagem
* Atualização de dados
* Exclusão de registros

Além disso, o sistema possui **regras de negócio**, como por exemplo:

 Bloqueio de operações quando determinadas condições não são atendidas (ex: limite excedido para empréstimos).

Essas regras estão implementadas na camada de **service**, garantindo a separação entre lógica de negócio e rotas.



 Instruções de Execução (Ambiente Ideal)

Em um ambiente com Node.js configurado corretamente, a aplicação pode ser executada seguindo os passos abaixo:

```bash
npm install
npm run dev
```

A API ficará disponível em:

```
http://localhost:3000
```

As rotas podem ser testadas utilizando ferramentas como **Postman** ou **Insomnia**.


 Testes Unitários e de Integração

O projeto possui estrutura preparada para testes unitários e de integração, que validam:

* O funcionamento correto dos endpoints
* As regras de negócio implementadas
* A integridade das operações de CRUD

 Observação importante:

Devido a **limitações técnicas no ambiente local de desenvolvimento** (problema de hardware no computador), não foi possível executar os testes automatizados neste momento. No entanto, a estrutura e o código necessários para os testes estão presentes no projeto.



# Vídeo de Apresentação

O repositório inclui um vídeo de apresentação técnica, conforme solicitado, no qual são demonstrados:

* A estrutura da API
* O código responsável pelo CRUD das entidades
* A implementação das regras de negócio
* A tentativa de execução da aplicação no ambiente local

O vídeo está disponível diretamente neste repositório.






