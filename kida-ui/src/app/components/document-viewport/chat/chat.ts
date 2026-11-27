import { Component, inject, Signal } from '@angular/core';
import { ChatMessage, ChatService } from '../../../services/chat-service';


@Component({
  imports: [],
  selector: 'app-chat',
  styleUrl: './chat.css',
  templateUrl: './chat.html',
})
export class Chat {
  private readonly chatService: ChatService = inject(ChatService);

  protected messages: Signal<ChatMessage[]> = this.chatService.messages;
  

  constructor() {}
  
  
  protected fileName: String = "Jaarverslag_2026_Definitief.pdf";
  protected fileStatus: String = "Geanalyseerd";
  protected classification: String = "Financieel rapport";
  protected docId: String = "#DOS-8942-X";
  protected docSize: String = "2.4 MB";
  protected status: String = "Gekoppeld"
}
