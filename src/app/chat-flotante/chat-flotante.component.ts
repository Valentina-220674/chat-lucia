import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-flotante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-flotante.component.html',
  styleUrls: ['./chat-flotante.component.css']
})
export class ChatFlotanteComponent {
  isOpen = false;
  userMessage = '';
  messages = [{ from: 'lucia', text: '¡Hola! 😊 Soy Lucía, ¿en qué puedo ayudarte hoy?' }];

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (this.userMessage.trim()) {
      this.messages.push({ from: 'user', text: this.userMessage });
      this.userMessage = '';
      setTimeout(() => {
        this.messages.push({ from: 'lucia', text: 'Gracias por tu mensaje 💬' });
      }, 800);
    }
  }
}