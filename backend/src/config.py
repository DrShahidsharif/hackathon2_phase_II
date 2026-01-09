import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Settings:
    """Application settings loaded from environment variables"""
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./test.db")
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"
    API_PREFIX: str = "/api"
    PROJECT_NAME: str = "Task Manager API"
    VERSION: str = "1.0.0"
    ALLOWED_HOSTS: list = ["*"]  # In production, restrict this to specific hosts

settings = Settings()