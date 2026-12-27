from pydantic import BaseModel, Field
from datetime import date
from typing import Optional

class HackathonCreate(BaseModel):
    hack_name: str
    start_date:date
    end_date:date
    eligibility:Optional[str]=None
    min_team_size:Optional[int]=None
    max_team_size:Optional[int]=None
    location:Optional[str]=None
    prize_pool:Optional[str]=None
    registration_deadline:Optional[date]=None
    image_url: str | None = None
    tracks: list[str] = Field(default_factory=list)

class HackathonResponse(HackathonCreate):
    hack_id:int

    class Config:
        from_attributes=True