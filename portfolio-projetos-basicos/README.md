# Portfólio Full Stack | ESS-IP

Olá! Sou um desenvolvedor em formação, interessado em criar aplicações web que resolvam problemas do dia a dia. Este repositório reúne três projetos práticos para demonstrar fundamentos de Front-end, Back-end, APIs REST e persistência de dados.

## Projetos

| Projeto | O que faz | Front-end | Back-end |
|---|---|---|---|
| [01 — Gerenciador de Tarefas](./01-gerenciador-tarefas/) | Cadastrar, listar, concluir, reabrir e excluir tarefas. | HTML, CSS e JavaScript | Python, FastAPI e SQLite |
| [02 — Agenda de Contatos](./02-agenda-contatos/) | Gerenciar contatos, validar dados e pesquisar por nome ou e-mail. | HTML, CSS e JavaScript | Python, FastAPI e SQLite |
| [03 — Controle de Estoque](./03-controle-estoque/) | Cadastrar produtos, acompanhar quantidades e identificar estoque baixo. | HTML, CSS e JavaScript | Python, FastAPI e SQLite |

## Tecnologias

- **Front-end:** HTML5, CSS3 e JavaScript.
- **Back-end:** Python e FastAPI.
- **Banco de dados:** SQLite e SQLAlchemy.
- **Validação:** Pydantic.
- **Conceitos:** API REST, CRUD, requisições HTTP, organização de pastas e tratamento básico de erros.

## Como executar

Cada projeto é independente e possui seu próprio `README.md`. Em geral, é necessário ter Python 3.10 ou superior.

1. Abra o terminal na pasta `backend` do projeto desejado.
2. Crie e ative um ambiente virtual.
3. Instale as dependências: `python -m pip install -r requirements.txt`.
4. Inicie a aplicação: `python -m uvicorn app.main:app --reload`.
5. Acesse `http://127.0.0.1:8000`.
6. Consulte a documentação da API em `http://127.0.0.1:8000/docs`.

Consulte o README de cada projeto para os comandos completos no Windows/PowerShell.

## Capturas de tela

As capturas reais serão adicionadas após executar cada aplicação. Veja as orientações em [`assets/screenshots/README.md`](./assets/screenshots/README.md).

## Objetivo

Este portfólio é um espaço de aprendizado e evolução. Os projetos demonstram conhecimentos fundamentais e podem receber melhorias futuras, como testes automatizados, autenticação e deploy.

## Contato

- GitHub: [@ESS-IP](https://github.com/ESS-IP)

---

*Projetos desenvolvidos para estudo e portfólio. Não foram projetados para uso em produção sem melhorias adicionais de segurança, testes e configuração.*
