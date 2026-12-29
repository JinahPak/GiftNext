"""Rank gifts with a pretrained multilingual MiniLM. No training in the app."""

import threading

import numpy as np

MODEL_NAME = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
_model = None
_lock = threading.Lock()


def get_model():
    global _model
    with _lock:
        if _model is None:
            from fastembed import TextEmbedding

            _model = TextEmbedding(model_name=MODEL_NAME)
            # Download and load once. The first call is the slow one.
            next(_model.embed(["gift"]))
        return _model


def rank_products(query, products):
    text = (query or "").strip()[:500]
    items = []
    for product in products or []:
        name = str(product.get("text") or "").strip()
        if product.get("id") and name:
            items.append({"id": str(product["id"]), "text": name[:400]})
        if len(items) >= 400:
            break
    if not text or not items:
        return {}
    model = get_model()
    with _lock:
        vectors = [np.asarray(vector, dtype=np.float32) for vector in model.embed([text] + [item["text"] for item in items])]
    query_vec = vectors[0]
    query_norm = float(np.linalg.norm(query_vec)) or 1.0
    scores = {}
    for item, vector in zip(items, vectors[1:]):
        denom = query_norm * (float(np.linalg.norm(vector)) or 1.0)
        scores[item["id"]] = round(float(np.dot(query_vec, vector) / denom), 4)
    return scores
