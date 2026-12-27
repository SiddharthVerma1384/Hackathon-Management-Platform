from sqlalchemy import Column, BigInteger, String, Integer, Date, JSON
from app.database import Base

class Hackathon(Base):
    __tablename__ = "hackathons"

    hack_id = Column(BigInteger, primary_key=True, autoincrement=True)
    hack_name = Column(String, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    eligibility = Column(String(255))
    min_team_size = Column(Integer)
    max_team_size = Column(Integer)
    location = Column(String(255))
    prize_pool = Column(String(100))
    registration_deadline = Column(Date)
    image_url = Column(String, nullable=True)
    tracks = Column(JSON, nullable=False, default=list)