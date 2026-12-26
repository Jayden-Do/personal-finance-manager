from fastapi import APIRouter, Response, Depends, status
from app.schemas.user import UserCreate, UserResponse
from app.schemas.auth import LoginRequest
from app.services.auth import AuthService
from app.dependencies.auth import get_auth_service
from backend.app.core.config import settings


router = APIRouter(
    prefix="/auth",
    tags=["Auth"],
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    user_data: UserCreate,
    service: AuthService = Depends(get_auth_service),
):
    return service.register(
        username=user_data.username, email=user_data.email, password=user_data.password
    )


@router.post("/login")
def login(
    login_data: LoginRequest,
    response: Response,
    service: AuthService = Depends(get_auth_service),
):
    access_token = service.login(
        username=login_data.username,
        password=login_data.password,
    )

    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        max_age=settings.jwt_access_token_expire_days * 24 * 60 * 60,
        path="/",
    )

    return {"message": "Login successful"}


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(
        key="access_token",
        path="/",
    )

    return {"message": "Logout successful"}
