from fastapi import FastAPI

app = FastAPI()

# from fastapi.middleware.cors import CORSMiddleware

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=['http://localhost:8080'],
#     allow_credentials=True,
#     allow_methods=['*'],
#     allow_headers=['*'],
# )

@app.get("/api/py/profile")
def profile():
    return {"backend":"FastAPI", "name": "Jay J", "phone": "idrk"}