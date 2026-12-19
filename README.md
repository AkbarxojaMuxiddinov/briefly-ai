# Briefly

Briefly helps freelancers turn a client message into a project brief. Paste a request and get a short summary, a list of requested tasks and up to three questions to ask before estimating the work.

## How the AI works

I integrated Google Gemini into the Django backend. Gemini reads the client message, summarizes it in Uzbek and suggests follow-up questions in English. For example, when a bakery asks for a searchable catalog, product search belongs in the task list. Whether the bakery needs online payments is a question to clarify.

The backend validates the structured response with Pydantic and saves the original message alongside the analysis. Each user can search and reopen their own briefs.

## Stack

Django · Django REST Framework · Google Gemini API · PostgreSQL · HTML, CSS and JavaScript

## Run locally

1. Create and activate a Python 3.12 virtual environment.
2. Run `pip install -r requirements.txt`.
3. Copy `.env.example` to `.env`. Set your Gemini API key, model and Django secret key.
4. Run `python manage.py migrate`, then `python manage.py runserver`.
5. Open http://127.0.0.1:8000 and create an account.

Local development uses SQLite. The hosted version uses PostgreSQL through `DATABASE_URL`. Messages submitted for analysis are sent to Google Gemini.
