from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship, declarative_base
from .database import Base


class ServicePhone(Base):
    """Таблица для служебных телефонов"""
    __tablename__ = "service_phones"

    id = Column(Integer, primary_key=True, index=True)
    contact_id = Column(Integer, ForeignKey("contacts.id"), nullable=False)
    phone = Column(String(20), default="")
    fax = Column(String(20), default="")
    modem = Column(String(20), default="")
    mg = Column(String(20), default="")

    contact = relationship("Contact", back_populates="service_phones")


class Contact(Base):
    """Основная модель контакта"""
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)

    # Иерархические поля
    enterprise = Column(String(100), index=True, nullable=False)
    subdivision = Column(String(100), index=True, default="")
    department = Column(String(100), index=True, default="")
    laboratory = Column(String(100), index=True, default="")

    # Контактная информация
    full_name = Column(String(200), index=True, nullable=False)
    service = Column(String(100), default="")
    position = Column(String(100), default="")

    # Телефоны
    corp_internal = Column(String(20), default="")
    internal_enterprise = Column(String(20), default="")

    # Прочее
    email = Column(String(100), default="")
    installation_address = Column(String(200), default="")
    profile_image = Column(Text, default="")

    # Связи
    service_phones = relationship("ServicePhone", back_populates="contact", cascade="all, delete-orphan")