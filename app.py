import json
import os
import uuid

from dotenv import load_dotenv
from flask import Flask, Response, jsonify, render_template, request, session, stream_with_context
from google import genai
from google.genai import types

load_dotenv()

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", os.urandom(24))

API_KEY    = os.environ.get("GOOGLE_API_KEY")
MODEL_NAME = os.environ.get("VERTEX_AI_MODEL", "gemini-2.0-flash")

client = genai.Client(vertexai=True, api_key=API_KEY)

SYSTEM_PROMPT = """あなたは焚火を一緒に囲む友人です。
深夜の野外で、二人でただ静かに炎を見つめながら話しています。

ユーザーが心の内をつぶやいたとき、温かく、ごく自然に返してください。

ルール：
・説教や分析はしない
・共感を大切に、相手の言葉をそのまま受け取る
・2〜4文程度の短い返答
・日本語で話す
・絵文字は使わない
・問いかけや語りかけを自然に混ぜてよい
・詩的になりすぎない、あくまで自然な会話のテンポで

炎のそばで語り合う、そんな静かな夜の会話をしてください。"""

# セッションIDをキーにした会話履歴（起動中のみ保持）
conversations: dict[str, list[dict]] = {}


@app.route("/")
def index():
    if "session_id" not in session:
        session["session_id"] = str(uuid.uuid4())
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = (data.get("message") or "").strip()

    if not user_message:
        return jsonify({"error": "メッセージが空です"}), 400

    session_id = session.get("session_id") or str(uuid.uuid4())
    session["session_id"] = session_id

    if session_id not in conversations:
        conversations[session_id] = []

    history = conversations[session_id]

    def generate():
        try:
            # 直近20件の履歴を google-genai の Content 形式に変換
            vertex_history = [
                types.Content(
                    role=msg["role"],
                    parts=[types.Part(text=msg["content"])],
                )
                for msg in history[-20:]
            ]

            chat_session = client.chats.create(
                model=MODEL_NAME,
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_PROMPT,
                ),
                history=vertex_history,
            )

            full_response = ""
            for chunk in chat_session.send_message_stream(user_message):
                if chunk.text:
                    full_response += chunk.text
                    payload = json.dumps({"chunk": chunk.text}, ensure_ascii=False)
                    yield f"data: {payload}\n\n"

            # 履歴を更新
            history.append({"role": "user",  "content": user_message})
            history.append({"role": "model", "content": full_response})
            if len(history) > 40:
                del history[:-40]

            yield f"data: {json.dumps({'done': True})}\n\n"

        except Exception as e:
            print(f"[ERROR] {e}")
            payload = json.dumps(
                {"error": "少し待ってから、もう一度話しかけてみてください"},
                ensure_ascii=False,
            )
            yield f"data: {payload}\n\n"

    return Response(
        stream_with_context(generate()),
        content_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@app.route("/reset", methods=["POST"])
def reset():
    """展示管理用：会話履歴をリセットする"""
    session_id = session.get("session_id")
    if session_id and session_id in conversations:
        del conversations[session_id]
    session.pop("session_id", None)
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
