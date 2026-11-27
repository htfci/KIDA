import { HttpClient } from '@angular/common/http';
import { Service, signal, WritableSignal, Signal, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface ChatMessage {
    id: number;
    sender: 'user' | 'ai';
    text: string;
}

@Service()
export class ChatService {
    private nextId: number = 0;
    private _messages: WritableSignal<ChatMessage[]> = signal([]);
    readonly messages: Signal<ChatMessage[]> = this._messages.asReadonly();

    private httpClient: HttpClient = inject(HttpClient);
    private readonly URL: string = "/api/v1/files/task/chat";

    private addMessage(sender: 'user' | 'ai', text: string): void {
        const message: ChatMessage = { id: this.nextId++, sender, text };
        this._messages.update((current) => [...current, message]);
    }

    public sendPrompt(prompt: string): void {
        this.addMessage('user', prompt);
        const response: Observable<string> = this.httpClient.post<string>(this.URL, prompt, { responseType: "text" });
        response.subscribe({
            next: (responseString) => this.addMessage('ai', responseString),
            error: (err) => console.error('Failed to send prompt:', err),
        });
    }

    constructor() { }
}
