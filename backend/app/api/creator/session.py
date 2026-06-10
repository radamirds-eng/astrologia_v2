from fastapi import APIRouter

from app.modules.creator_auth import get_creator_permissions, get_creator_session
from app.modules.creator_auth.schemas import CreatorPermissionsResponse, CreatorSessionResponse

router = APIRouter(tags=["creator-auth"])


@router.get(
    "/api/creator/session",
    response_model=CreatorSessionResponse,
    response_model_by_alias=True,
)
def creator_session() -> CreatorSessionResponse:
    return get_creator_session()


@router.get(
    "/api/creator/permissions",
    response_model=CreatorPermissionsResponse,
    response_model_by_alias=True,
)
def creator_permissions() -> CreatorPermissionsResponse:
    return get_creator_permissions()
