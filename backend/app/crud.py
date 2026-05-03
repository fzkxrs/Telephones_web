from sqlalchemy.orm import Session
from sqlalchemy import or_
from . import models, schemas


def get_contact(db: Session, contact_id: int):
    return db.query(models.Contact).filter(models.Contact.id == contact_id).first()


def get_contacts(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Contact).offset(skip).limit(limit).all()


def search_contacts(db: Session, search: str, skip: int = 0, limit: int = 100):
    return db.query(models.Contact).filter(
        or_(
            models.Contact.enterprise.contains(search),
            models.Contact.subdivision.contains(search),
            models.Contact.department.contains(search),
            models.Contact.laboratory.contains(search),
            models.Contact.full_name.contains(search),
            models.Contact.service.contains(search),
            models.Contact.position.contains(search),
            models.Contact.corp_internal.contains(search),
            models.Contact.internal_enterprise.contains(search),
            models.Contact.email.contains(search),
            models.Contact.installation_address.contains(search),
        )
    ).offset(skip).limit(limit).all()


def create_contact(db: Session, contact: schemas.ContactCreate):
    db_contact = models.Contact(**contact.model_dump())
    db.add(db_contact)
    db.flush()  # Чтобы получить ID контакта
    
    # Создаём служебные телефоны
    if contact.service_phones:
        for phone_data in contact.service_phones:
            db_phone = models.ServicePhone(
                contact_id=db_contact.id,
                **phone_data.model_dump()
            )
            db.add(db_phone)
    
    db.commit()
    db.refresh(db_contact)
    return db_contact


def update_contact(db: Session, contact_id: int, contact: schemas.ContactUpdate):
    db_contact = db.query(models.Contact).filter(models.Contact.id == contact_id).first()
    if not db_contact:
        return None
    
    # Обновляем основные поля
    update_data = contact.model_dump()
    service_phones = update_data.pop('service_phones', [])
    
    for field, value in update_data.items():
        setattr(db_contact, field, value)
    
    # Удаляем старые служебные телефоны и создаём новые
    db.query(models.ServicePhone).filter(
        models.ServicePhone.contact_id == contact_id
    ).delete()
    
    if service_phones:
        for phone_data in service_phones:
            db_phone = models.ServicePhone(
                contact_id=contact_id,
                **phone_data
            )
            db.add(db_phone)
    
    db.commit()
    db.refresh(db_contact)
    return db_contact


def delete_contact(db: Session, contact_id: int):
    db_contact = db.query(models.Contact).filter(models.Contact.id == contact_id).first()
    if db_contact:
        db.delete(db_contact)
        db.commit()
        return True
    return False
