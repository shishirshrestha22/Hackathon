from datetime import date
from uuid import UUID

from fastapi import APIRouter
from pydantic import BaseModel, Field, StrictBool

from .main import Name, Session

router = APIRouter(prefix="/api")


class Offering(BaseModel):
    class_name: Name
    subject: Name
    term: Name
    teacher: UUID


class Enrollment(BaseModel):
    student: UUID


class Register(BaseModel):
    day: date
    slot: int = Field(ge=1, le=20)
    marks: dict[UUID, StrictBool] = Field(min_length=1, max_length=500)


@router.get("/classes")
async def classes(campus: Session):
    await campus.require("student", "teacher", "admin")
    return await campus.call("/rest/v1/offerings", params={"order": "class_name,subject"})


@router.get("/admin/directory")
async def directory(campus: Session):
    await campus.require("admin")
    return await campus.call("/rest/v1/profiles", params={"approved": "eq.true", "order": "name"})


@router.post("/classes", status_code=201)
async def create(data: Offering, campus: Session):
    await campus.require("admin")
    return await campus.rpc("create_offering", **{"p_" + k: v for k, v in data.model_dump(mode="json").items()})


@router.post("/classes/{offering}/enroll")
async def enroll(offering: UUID, data: Enrollment, campus: Session):
    await campus.require("admin")
    return await campus.rpc("enroll", p_offering=str(offering), p_student=str(data.student))


@router.get("/classes/{offering}/roster")
async def roster(offering: UUID, campus: Session):
    await campus.require("teacher", "admin")
    return await campus.rpc("roster", p_offering=str(offering))


@router.post("/classes/{offering}/attendance")
async def mark(offering: UUID, data: Register, campus: Session):
    await campus.require("teacher")
    return await campus.rpc("record_attendance", p_offering=str(offering),
                            **{"p_" + k: v for k, v in data.model_dump(mode="json").items()})


@router.get("/classes/{offering}/attendance")
async def records(offering: UUID, campus: Session, day: date | None = None, slot: int | None = None):
    await campus.require("student", "teacher", "admin")
    filters = {"offering": f"eq.{offering}", "order": "day.desc,slot.desc,student"}
    if day:
        filters["day"] = f"eq.{day}"
    if slot:
        filters["slot"] = f"eq.{slot}"
    return await campus.call("/rest/v1/attendance_records", params=filters)
