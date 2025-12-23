import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ChatService } from './chat.service';
import { ChangeDetectorRef, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';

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
    { from: '', text: '' }
  ];

  constructor(private chatService: ChatService, private cdr: ChangeDetectorRef, private zone: NgZone, private http: HttpClient) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  uploadPDF(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  this.http.post("http://localhost:3020/upload-pdf", formData)
    .subscribe(() => {
      console.log("PDF indexado");
    });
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
    this.zone.run(() => {
      this.messages.push({
        from: 'lucia',
        text: res.reply
      });

      this.cdr.detectChanges();
    });
  },
  error: (err) => console.error(err)
});
  }
}