from fastapi import FastAPI

app = FastAPI(
    title="DocMind API",
    description="AI powered document question answering system",
    version="1.0.0"
)

@app.get("/")
def root():
    return {
        "message":"Welcome to DocMind",
        "status":"Running"
    }

@app.get("/health")
def health_check():
    return {
        "message":"Healthy",
        "application":"DocMind"
    }



