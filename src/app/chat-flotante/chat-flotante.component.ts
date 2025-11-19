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
    { from: 'lucia', text: '¡Hola! 😊 Soy Lucía, ¿en qué puedo ayudarte hoy?' }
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
        this.messages.push({ from: 'lucia', text: res.reply });
      },
      error: (err) => {
        console.error('Error al enviar el mensaje:', err);
        this.messages.push({
          from: 'lucia',
          text: 'Lo siento 😔, hubo un problema al conectar con el servidor.'
        });
      }
    });
  }
}