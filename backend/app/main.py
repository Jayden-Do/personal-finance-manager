from fastapi import FastAPI

from app.api.auth import router as auth_router
from app.api.user import router as user_router
from app.api.plugin import router as plugin_router

app = FastAPI(
    title="Personal Finance Manager API",
)

app.include_router(auth_router, prefix="/api")
app.include_router(user_router, prefix="/api")
app.include_router(plugin_router, prefix="/api")
