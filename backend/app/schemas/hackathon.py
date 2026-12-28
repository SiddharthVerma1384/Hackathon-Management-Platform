from pydantic import BaseModel, Field, field_validator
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

    @field_validator("tracks", mode="before")
    @classmethod
    def split_track_values(cls, value):
        if value is None:
            return []
        if isinstance(value, str):
            value = [value]

        return [
            part.strip()
            for track in value
            if isinstance(track, str)
            for part in track.split(",")
            if part.strip()
        ]

class HackathonResponse(HackathonCreate):
    hack_id:int

    class Config:
        from_attributes=True
