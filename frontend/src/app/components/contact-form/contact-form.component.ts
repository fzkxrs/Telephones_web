import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Contact, ContactCreate } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent implements OnInit {
  contactForm!: FormGroup;
  isEditMode: boolean = false;
  contactId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      enterprise: ['', [Validators.required]],
      subdivision: [''],
      department: [''],
      laboratory: [''],
      full_name: ['', [Validators.required]],
      service: [''],
      position: [''],
      corp_internal: [''],
      internal_enterprise: [''],
      email: [''],
      installation_address: [''],
      profile_image: [''],
      service_phones: this.fb.array([this.createServicePhoneGroup()])
    });
  }

  get servicePhones(): FormArray {
    return this.contactForm.get('service_phones') as FormArray;
  }

  createServicePhoneGroup(): FormGroup {
    return this.fb.group({
      phone: [''],
      fax: [''],
      modem: [''],
      mg: ['']
    });
  }

  addServicePhone(): void {
    this.servicePhones.push(this.createServicePhoneGroup());
  }

  removeServicePhone(index: number): void {
    if (this.servicePhones.length > 1) {
      this.servicePhones.removeAt(index);
    }
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.contactId = +id;
        this.contactService.getContact(this.contactId).subscribe({
          next: (data) => {
            // Заполняем основные поля
            this.contactForm.patchValue({
              enterprise: data.enterprise || '',
              subdivision: data.subdivision || '',
              department: data.department || '',
              laboratory: data.laboratory || '',
              full_name: data.full_name || '',
              service: data.service || '',
              position: data.position || '',
              corp_internal: data.corp_internal || '',
              internal_enterprise: data.internal_enterprise || '',
              email: data.email || '',
              installation_address: data.installation_address || '',
              profile_image: data.profile_image || ''
            });

            // Заполняем служебные телефоны
            if (data.service_phones && data.service_phones.length > 0) {
              const servicePhonesArray = this.contactForm.get('service_phones') as FormArray;
              servicePhonesArray.clear();
              data.service_phones.forEach((sp: any) => {
                servicePhonesArray.push(this.fb.group({
                  phone: sp.phone || '',
                  fax: sp.fax || '',
                  modem: sp.modem || '',
                  mg: sp.mg || ''
                }));
              });
            }
          },
          error: (err) => {
            console.error('Ошибка при загрузке контакта:', err);
          }
        });
      }
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formValue = this.contactForm.value;

    // Фильтруем пустые строки служебных телефонов
    const filteredPhones = formValue.service_phones.filter((sp: any) =>
      sp.phone || sp.fax || sp.modem || sp.mg
    );

    const contact: ContactCreate = {
      enterprise: formValue.enterprise,
      subdivision: formValue.subdivision,
      department: formValue.department,
      laboratory: formValue.laboratory,
      full_name: formValue.full_name,
      service: formValue.service,
      position: formValue.position,
      corp_internal: formValue.corp_internal,
      internal_enterprise: formValue.internal_enterprise,
      email: formValue.email,
      installation_address: formValue.installation_address,
      profile_image: formValue.profile_image,
      service_phones: filteredPhones.length > 0 ? filteredPhones : []
    };

    if (this.isEditMode && this.contactId) {
      this.contactService.updateContact(this.contactId, contact).subscribe({
        next: () => {
          this.router.navigate(['/contacts']);
        },
        error: (err) => {
          console.error('Ошибка при обновлении:', err);
        }
      });
    } else {
      this.contactService.createContact(contact).subscribe({
        next: () => {
          this.router.navigate(['/contacts']);
        },
        error: (err) => {
          console.error('Ошибка при создании:', err);
        }
      });
    }
  }
}