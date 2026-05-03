export interface ServicePhone {
  id?: number;
  contact_id?: number;
  phone: string;
  fax: string;
  modem: string;
  mg: string;
}

export interface Contact {
  id?: number;
  enterprise: string;
  subdivision: string;
  department: string;
  laboratory: string;
  full_name: string;
  service: string;
  position: string;
  corp_internal: string;
  internal_enterprise: string;
  email: string;
  installation_address: string;
  profile_image: string;
  service_phones: ServicePhone[];
}

export interface ContactCreate {
  enterprise: string;
  subdivision: string;
  department: string;
  laboratory: string;
  full_name: string;
  service: string;
  position: string;
  corp_internal: string;
  internal_enterprise: string;
  email: string;
  installation_address: string;
  profile_image: string;
  service_phones: ServicePhone[];
}

export interface ContactUpdate {
  enterprise: string;
  subdivision: string;
  department: string;
  laboratory: string;
  full_name: string;
  service: string;
  position: string;
  corp_internal: string;
  internal_enterprise: string;
  email: string;
  installation_address: string;
  profile_image: string;
  service_phones: ServicePhone[];
}