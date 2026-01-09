from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone
import uuid

class UserBase(SQLModel):
    """
    Base model for User with common fields.
    """
    email: str = Field(
        unique=True,
        nullable=False,
        description="Unique email address for the user"
    )
    name: Optional[str] = Field(
        default=None,
        description="Optional display name for the user"
    )

class User(UserBase, table=True):
    """
    User model representing a registered user in the database.
    """
    id: Optional[str] = Field(
        default_factory=lambda: str(uuid.uuid4()),
        primary_key=True,
        description="Unique identifier for the user"
    )
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
        description="Timestamp when the user account was created"
    )

class UserCreate(UserBase):
    """
    Model for creating a new user.
    """
    pass

class UserUpdate(SQLModel):
    """
    Model for updating an existing user.
    """
    email: Optional[str] = Field(default=None)
    name: Optional[str] = Field(default=None)

class UserPublic(UserBase):
    """
    Public model for returning user data without sensitive information.
    """
    id: str
    created_at: datetime