
# from fastapi import FastAPI,Depends,status
# from sqlalchemy.orm import Session
# from app.database import get_db
# from app.models.hackathon import Hackathon
# from app.schemas.hackathon import HackathonCreate, HackathonResponse
# from fastapi.middleware.cors import CORSMiddleware
# from fastapi import UploadFile, File, HTTPException
# import cloudinary.uploader
# import app.cloudinary_config
# from fastapi import Form
# from datetime import date
# from typing import Optional

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# def home():
#     return {"message": "Hackathon Management System API is running!"}

# @app.post(
#     "/hackathons",
#     response_model=HackathonResponse,
#     status_code=status.HTTP_201_CREATED
# )

# def create_hackathon(
#     hackathon: HackathonCreate,
#     db: Session=Depends(get_db)
# ):

#     new_hackathon=Hackathon(**hackathon.model_dump())
#     db.add(new_hackathon)
#     db.commit()
#     db.refresh(new_hackathon)

#     return new_hackathon

# @app.get("/hackathons", response_model=list[HackathonResponse])
# def get_hackathons(db: Session = Depends(get_db)):

#     hackathons = db.query(Hackathon).all()

#     return hackathons

# @app.post("/upload-image")
# async def upload_image(file: UploadFile = File(...)):

#     if not file.content_type.startswith("image/"):
#         raise HTTPException(
#             status_code=400,
#             detail="Only image files are allowed"
#         )

#     try:
#         result = cloudinary.uploader.upload(
#             file.file,
#             folder="hackathon_images"
#         )

#         return {
#             "message": "Image uploaded successfully",
#             "image_url": result["secure_url"]
#         }

#     except Exception as e:
#         raise HTTPException(
#             status_code=500,
#             detail=str(e)
#         )


from fastapi import FastAPI, Depends, status, UploadFile, File, HTTPException, Form
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import Base, engine, get_db
from app.models.hackathon import Hackathon
from app.schemas.hackathon import HackathonResponse
from fastapi.middleware.cors import CORSMiddleware
from datetime import date
from typing import Optional
import cloudinary.uploader
import app.cloudinary_config

app = FastAPI()

@app.on_event("startup")
def initialize_database():
    Base.metadata.create_all(bind=engine)
    with engine.begin() as connection:
        connection.execute(
            text(
                "ALTER TABLE hackathons "
                "ADD COLUMN IF NOT EXISTS tracks JSON NOT NULL DEFAULT '[]'::json"
            )
        )

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Hackathon Management System API is running!"}


# Create hackathon with image upload
@app.post(
    "/hackathons",
    response_model=HackathonResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_hackathon(
    hack_name: str = Form(...),
    start_date: date = Form(...),
    end_date: date = Form(...),
    eligibility: Optional[str] = Form(None),
    min_team_size: Optional[int] = Form(None),
    max_team_size: Optional[int] = Form(None),
    location: Optional[str] = Form(None),
    prize_pool: Optional[str] = Form(None),
    registration_deadline: Optional[date] = Form(None),
    tracks: list[str] = Form(default=[]),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Only image files are allowed"
        )

    try:
        result = cloudinary.uploader.upload(
            file.file,
            folder="hackathon_images"
        )

        image_url = result["secure_url"]

        new_hackathon = Hackathon(
            hack_name=hack_name,
            start_date=start_date,
            end_date=end_date,
            eligibility=eligibility,
            min_team_size=min_team_size,
            max_team_size=max_team_size,
            location=location,
            prize_pool=prize_pool,
            registration_deadline=registration_deadline,
            image_url=image_url,
            # Store each comma-separated track as its own JSON array item.
            tracks=[
                part.strip()
                for track in tracks
                for part in track.split(",")
                if part.strip()
            ]
        )

        db.add(new_hackathon)
        db.commit()
        db.refresh(new_hackathon)

        return new_hackathon

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        await file.close()


# Get all hackathons
@app.get(
    "/hackathons",
    response_model=list[HackathonResponse]
)
def get_hackathons(db: Session = Depends(get_db)):

    hackathons = db.query(Hackathon).order_by(Hackathon.hack_id).all()

    return hackathons


@app.get(
    "/hackathons/{hackathon_id}",
    response_model=HackathonResponse
)
def get_hackathon(hackathon_id: int, db: Session = Depends(get_db)):
    hackathon = db.get(Hackathon, hackathon_id)
    if hackathon is None:
        raise HTTPException(status_code=404, detail="Hackathon not found")
    return hackathon


# Standalone image upload endpoint
@app.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Only image files are allowed"
        )

    try:
        result = cloudinary.uploader.upload(
            file.file,
            folder="hackathon_images"
        )

        return {
            "message": "Image uploaded successfully",
            "image_url": result["secure_url"]
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        await file.close()
