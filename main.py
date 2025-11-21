import os
import markdown2
from fastapi import FastAPI, Request, Form
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

app = FastAPI()

templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

chat_history = []


def format_ai_response(text):
    return markdown2.markdown(
        text,
        extras=[
            "fenced-code-blocks",
            "tables",
            "strike",
            "task_list",
            "code-friendly",
            "break-on-newline",
        ]
    )


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "messages": chat_history,
        }
    )


@app.post("/chat")
def chat(
    request: Request,
    user_input: str = Form(...),
    edit_mode: int = Form(0),
    edit_index: int = Form(0),
):

    if edit_mode == 1:
        update_index = edit_index - 1
        chat_history[update_index]["text"] = user_input
    else:
        chat_history.append({"sender": "user", "text": user_input})

    response = client.chat.completions.create(
        messages=[{"role": "user", "content": user_input}],
        model="llama-3.3-70b-versatile"
    )

    raw_output = response.choices[0].message.content
    formatted_output = format_ai_response(raw_output)

    chat_history.append({
        "sender": "bot",
        "text": formatted_output,
    })

    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "messages": chat_history,
        }
    )
