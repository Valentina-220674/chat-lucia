import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat-flotante',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chat-flotante.component.html',
  styleUrls: ['./chat-flotante.component.css']
})
export class ChatFlotanteComponent {
  isOpen = false;
  userMessage = '';
  messages = [
    { from: 'lucia', text: 'Soy Lucía, tu asesora virtual y te ayudaré con tu consulta' }
  ];

  constructor(private chatService: ChatService) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    const message = this.userMessage.trim();
    if (!message) return;

    // Mensaje del usuario
    this.messages.push({ from: 'user', text: message });
    this.userMessage = '';

    // Llamar al servicio
    this.chatService.sendMessage(message).subscribe({
      next: (res) => {
        console.log("Respuesta de n8n:", res);

        const reply = res?.reply ?? 'Sin respuesta del servidor';

        this.messages.push({
          from: 'lucia',
          text: reply
        });
      },

  error: (err) => {
    console.log('Error:', err);
  }
});
  }
}