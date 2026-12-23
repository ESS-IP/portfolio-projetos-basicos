# Portfólio Full Stack — Projetos Básicos

Três projetos pequenos e completos para demonstrar fundamentos de desenvolvimento Front-end e Back-end.

## Projetos

| Projeto | Front-end | Back-end | Conceitos demonstrados |
|---|---|---|---|
| 01 — Gerenciador de Tarefas | HTML, CSS, JavaScript | Python, FastAPI, SQLite | CRUD, formulários, eventos, API REST |
| 02 — Agenda de Contatos | HTML, CSS, JavaScript | Python, FastAPI, SQLite | validação, busca, filtros, CRUD |
| 03 — Controle de Estoque | HTML, CSS, JavaScript | Python, FastAPI, SQLite | CRUD, regras de negócio, cálculos, atualização de dados |

Os projetos são independentes. Cada pasta contém seu próprio front-end, back-end, banco SQLite e instruções.

## Requisitos

- Windows 10/11
- Python 3.10 ou superior
- Navegador atualizado
- Git (para publicar no GitHub)

## Como executar qualquer projeto

1. Abra o PowerShell.
2. Entre na pasta do projeto e depois na pasta `backend`. Exemplo:

   ```powershell
   cd caminho\portfolio-projetos-basicos\01-gerenciador-tarefas\backend
   ```

3. Crie e ative o ambiente virtual:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   Se o PowerShell bloquear a ativação, execute nesta janela:

   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\.venv\Scripts\Activate.ps1
   ```

4. Instale as dependências:

   ```powershell
   python -m pip install -r requirements.txt
   ```

5. Inicie a API:

   ```powershell
   python -m uvicorn app.main:app --reload
   ```

6. Abra no navegador:

   - Aplicação: `http://127.0.0.1:8000`
   - Documentação interativa da API: `http://127.0.0.1:8000/docs`

O front-end é servido pelo próprio FastAPI, então não é necessário iniciar outro servidor.

## Publicar no GitHub

Crie um repositório no GitHub. Na pasta raiz deste pacote, execute:

```powershell
git init
git add .
git commit -m "Adiciona portfólio com três projetos full stack"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio-projetos-basicos.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário do GitHub.

## Boas práticas incluídas

- Separação entre `frontend` e `backend`
- API REST com operações GET, POST, PUT e DELETE
- Banco de dados SQLite
- Validação básica de dados com Pydantic
- Tratamento de erros HTTP
- Interface responsiva
- JavaScript usando `fetch` para consumir a API
- Arquivo `.gitignore`

## Observação

Estes são projetos de portfólio para estudo. Não incluem autenticação, controle de acesso ou proteção para uso em produção. Antes de publicar, confira se não colocou senhas, tokens ou dados pessoais reais.
