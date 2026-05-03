from pydantic import BaseModel
from typing import Optional, List


class ServicePhoneBase(BaseModel):
    phone: str = ""
    fax: str = ""
    modem: str = ""
    mg: str = ""


class ServicePhoneCreate(ServicePhoneBase):
    pass


class ServicePhoneUpdate(ServicePhoneBase):
    pass


class ServicePhoneResponse(ServicePhoneBase):
    id: int
    contact_id: int

    class Config:
        from_attributes = True


class ContactBase(BaseModel):
    # Иерархические поля
    enterprise: str
    subdivision: str = ""
    department: str = ""
    laboratory: str = ""

    # Контактная информация
    full_name: str
    service: str = ""
    position: str = ""

    # Телефоны
    corp_internal: str = ""
    internal_enterprise: str = ""

    # Прочее
    email: str = ""
    installation_address: str = ""
    profile_image: str = ""


class ContactCreate(ContactBase):
    service_phones: List[ServicePhoneCreate] = []


class ContactUpdate(ContactBase):
    service_phones: List[ServicePhoneCreate] = []


class ContactResponse(ContactBase):
    id: int
    service_phones: List[ServicePhoneResponse] = []

    class Config:
        from_attributes = True

class ContactResponse(ContactBase):
    id: int
    service_phones: List[ServicePhoneResponse] = []

    class Config:
        from_attributes = True


# Алиасы для обратной совместимости
Contact = ContactResponse