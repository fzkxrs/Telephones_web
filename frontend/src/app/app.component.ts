import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <header>
        <h1>Телефонный справочник</h1>
        <nav>
          <a routerLink="/contacts" routerLinkActive="active">Все контакты</a>
          <a routerLink="/contacts/new" routerLinkActive="active">Добавить контакт</a>
        </nav>
      </header>
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Телефонный справочник';
}