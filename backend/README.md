# AI Voice Assistant for Government Schemes: Backend

FastAPI service with MongoDB, JWT authentication and Gemini chat. Requires Python 3.10 or newer.

## Setup (Windows)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

On macOS or Linux, use `source .venv/bin/activate` and `cp .env.example .env`.

Set these values in `.env`:

| Variable | Value |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string, or a local MongoDB address |
| `JWT_SECRET_KEY` | Output of `python -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `GOOGLE_API_KEY` | Gemini API key from https://aistudio.google.com/apikey |
| `GEMINI_MODEL` | Optional, defaults to `gemini-3.5-flash-lite` |

Atlas checklist: add your IP address under Network Access, create a database user, and percent-encode special characters in the password.

Without `JWT_SECRET_KEY`, development mode uses a temporary key, so every restart logs users out. Production mode (`ENVIRONMENT=production`) refuses to start without a key of at least 32 characters.

## Run

```bash
uvicorn app.main:app --reload
```

Interactive API docs: http://127.0.0.1:8000/docs (development only)

## Routes

| Method | Path | Access |
| --- | --- | --- |
| GET | `/` | Public |
| GET | `/health` | Public, returns 503 when MongoDB is unreachable |
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/profile` | Bearer token |
| POST | `/api/v1/chat` | Public |

`POST /api/v1/chat` accepts `{"message": "..."}` and returns `{"response": "..."}`. An optional `history` list of `{"role": "user" or "assistant", "content": "..."}` items carries the current conversation. Nothing is stored on the server.

Errors are returned as `{"detail": "message"}`.

## Structure

```text
app/
  api/v1/routes/   URL definitions
  controllers/     Request handling and response shaping
  services/        Business logic and database access
  models/          MongoDB documents
  schemas/         Request and response bodies
  core/            Settings, security, database, Gemini client
  middleware/      Authentication, error handling, request logging
  utils/           Logging setup and application errors
  main.py          Application entry point
```
