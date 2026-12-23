# Controle de Estoque

Cadastro de produtos com quantidade, preço e alerta de estoque baixo.

## Tecnologias
- Front-end: HTML5, CSS3 e JavaScript (Fetch API).
- Back-end: Python, FastAPI, SQLAlchemy e SQLite.

## Funcionalidades
- Cadastro e listagem de registros.
- Edição e exclusão.
- Validação de campos.
- Persistência em banco SQLite.
- API REST documentada automaticamente pelo FastAPI.

## Executar
No PowerShell, dentro da pasta `backend`:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Acesse `http://127.0.0.1:8000` e `http://127.0.0.1:8000/docs`.

## Estrutura
- `frontend/`: interface e JavaScript.
- `backend/app/`: aplicação FastAPI, modelos, schemas e rotas.
- O banco SQLite é criado automaticamente na primeira execução.
