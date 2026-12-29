# GiftNext

## Run on your Mac

Open a terminal **in this folder** (the one that contains `server.py` and `index.html`).

```bash
ls server.py requirements.txt
```

If that works:

```bash
python3 -m pip install -r requirements.txt
python3 server.py
```

Then open http://127.0.0.1:8000

If `requirements.txt` is missing, pull the latest code:

```bash
git pull origin main
```

The first time the server starts, it downloads a small pretrained gift-matching model (multilingual MiniLM). That model is not trained inside the app. If it cannot load, gift order falls back to the written rules.

Do **not** use `python3 -m http.server` — gift search, photos, and matching need `server.py`.