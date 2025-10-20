import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatFlotanteComponent } from './chat-flotante/chat-flotante.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ ChatFlotanteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('chat-lucia');
}