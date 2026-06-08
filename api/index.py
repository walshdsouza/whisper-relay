from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(docs_url="/api/docs", openapi_url="/api/openapi.json")

# In production (Vercel), rewrites handle this, but for local dev with different ports:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VerifyRequest(BaseModel):
    message: str
    p: int
    q: int
    g: int
    y: int
    r: int
    s: int

def deterministic_hash(message: str, r: int, q: int) -> int:
    hash_val = 0
    for char in message:
        hash_val = hash_val * 31 + ord(char)
    e = (hash_val + r) % q
    if e < 0:
        e += q
    return e

@app.post("/api/verify")
async def verify_signature(req: VerifyRequest):
    e_check = deterministic_hash(req.message, req.r, req.q)
    left_side = pow(req.g, req.s, req.p)
    right_side = (req.r * pow(req.y, e_check, req.p)) % req.p
    
    is_valid = (left_side == right_side)
    
    return {
        "is_valid": is_valid,
        "e_check": str(e_check),
        "left_side": str(left_side),
        "right_side": str(right_side)
    }
