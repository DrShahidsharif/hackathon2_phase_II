from fastapi import APIRouter, Depends, HTTPException, status
from typing import Dict
from src.auth.jwt import get_current_user, verify_token
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
from jose import jwt

router = APIRouter(prefix="/auth")

security = HTTPBearer()

@router.get("/validate-token",
            summary="Validate JWT token",
            description="Validate a JWT token and return user information.")
async def validate_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Validate a JWT token and return user information.

    Args:
        credentials: The HTTP authorization credentials containing the token

    Returns:
        Dictionary containing token validity information
    """
    try:
        token = credentials.credentials

        # Verify and decode the token
        payload = verify_token(token)

        # Extract user ID and expiration time
        user_id = payload.get("sub")
        exp = payload.get("exp")

        return {
            "valid": True,
            "user_id": user_id,
            "expires_at": exp,
            "message": "Token is valid"
        }
    except HTTPException:
        # Re-raise HTTP exceptions (like 401)
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error validating token: {str(e)}"
        )