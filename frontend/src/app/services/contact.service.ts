import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'http://localhost:8000/contacts';

  constructor(private http: HttpClient) { }

  getContacts(skip: number = 0, limit: number = 100): Observable<Contact[]> {
    let params = new HttpParams()
      .set('skip', skip.toString())
      .set('limit', limit.toString());

    return this.http.get<Contact[]>(this.apiUrl, { params });
  }

  searchContacts(search: string, skip: number = 0, limit: number = 100): Observable<Contact[]> {
    let params = new HttpParams()
      .set('search', search)
      .set('skip', skip.toString())
      .set('limit', limit.toString());

    return this.http.get<Contact[]>(this.apiUrl, { params });
  }

  getContact(id: number): Observable<Contact> {
    return this.http.get<Contact>(`${this.apiUrl}/${id}`);
  }

  createContact(contact: Contact): Observable<Contact> {
    return this.http.post<Contact>(this.apiUrl, contact);
  }

  updateContact(id: number, contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${this.apiUrl}/${id}`, contact);
  }

  deleteContact(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}