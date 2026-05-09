import { Component } from '@angular/core';
import { NavbarComponent } from './navbar/navbar.component'; // 👈 Add this import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'ebanking-web';
}
