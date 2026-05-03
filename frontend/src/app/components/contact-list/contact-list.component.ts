import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {
  contacts: Contact[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  expandedContact: number | null = null;

  constructor(
    private contactService: ContactService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.contactService.getContacts(0, 100).subscribe({
      next: (data) => {
        this.contacts = data;
      },
      error: (err) => {
        console.error('Ошибка при загрузке контактов:', err);
      }
    });
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.loadContacts();
      return;
    }
    
    this.contactService.searchContacts(this.searchTerm).subscribe({
      next: (data) => {
        this.contacts = data;
      },
      error: (err) => {
        console.error('Ошибка при поиске:', err);
      }
    });
  }

  onPageChange(page: number): void {
    if (page < 1) return;
    this.currentPage = page;
    const skip = (page - 1) * this.itemsPerPage;
    this.contactService.getContacts(skip, this.itemsPerPage).subscribe({
      next: (data) => {
        this.contacts = data;
      },
      error: (err) => {
        console.error('Ошибка при смене страницы:', err);
      }
    });
  }

  deleteContact(id: number): void {
    if (confirm('Вы уверены, что хотите удалить этот контакт?')) {
      this.contactService.deleteContact(id).subscribe({
        next: () => {
          this.contacts = this.contacts.filter(c => c.id !== id);
        },
        error: (err) => {
          console.error('Ошибка при удалении:', err);
        }
      });
    }
  }

  toggleExpand(id: number): void {
    this.expandedContact = this.expandedContact === id ? null : id;
  }

  goToEdit(id: number): void {
    this.router.navigate(['/contacts/edit', id]);
  }

  goToCreate(): void {
    this.router.navigate(['/contacts/create']);
  }

  formatPhone(phone: string): string {
    if (!phone) return '-';
    return phone;
  }

  formatEmail(email: string): string {
    if (!email) return '-';
    return email;
  }

  hasServicePhones(contact: Contact): boolean {
    return contact.service_phones && contact.service_phones.length > 0;
  }
}
