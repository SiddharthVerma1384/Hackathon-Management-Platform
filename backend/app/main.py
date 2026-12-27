
from fastapi import FastAPI,Depends,status
from sqlalchemy.orm import Session
from database import get_db
from models.hackathon import Hackathon
from schemas.hackathon import HackathonCreate, HackathonResponse
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Hackathon Management System API is running!"}

@app.post(
    "/hackathons",
    response_model=HackathonResponse,
    status_code=status.HTTP_201_CREATED
)

def create_hackathon(
    hackathon: HackathonCreate,
    db: Session=Depends(get_db)
):

    new_hackathon=Hackathon(**hackathon.model_dump())
    db.add(new_hackathon)
    db.commit()
    db.refresh(new_hackathon)

    return new_hackathon

@app.get("/hackathons", response_model=list[HackathonResponse])
def get_hackathons(db: Session = Depends(get_db)):

    hackathons = db.query(Hackathon).all()

    return hackathons