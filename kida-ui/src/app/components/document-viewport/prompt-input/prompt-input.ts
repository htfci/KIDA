import { Component, signal, inject, WritableSignal, computed, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../../services/chat-service'

@Component({
  imports: [FormsModule],
  selector: 'app-prompt-input',
  styleUrl: './prompt-input.css',
  templateUrl: './prompt-input.html',
})
export class PromptInput {
  private readonly chatService: ChatService = inject(ChatService);
  protected userInput: WritableSignal<string> = signal("");
  protected isDisabledButton: Signal<boolean> = computed(() => this.userInput().trim().length === 0);
  protected isOpenTools: boolean = false;
  

  constructor() {}

  // Event-interface represents an event which takes place on an EventTarget
  public onUserInput(event: Event): void {
    const eventType: string = event.type;
    const isCancelable: boolean = event.cancelable;
    let targetElement: EventTarget | null = event.target;

    if (targetElement instanceof HTMLTextAreaElement) {
      const input = targetElement.value.trim();
      this.userInput.set(input);
    }
    console.log(`Event type: ${eventType}\nEvent is cancelable: ${isCancelable}`);
  }
  
  public sendPrompt(event: Event, elementRef: HTMLTextAreaElement): void {
    const eventType: string = event.type;
    const isCancelable: boolean = event.cancelable;
    const parentElement = event.currentTarget;
    const input = this.userInput();

    if (input === "") {
      console.log("user input is empty. Nothing to send");
      return;
    } else {
      this.chatService.sendPrompt(input);
    }
    console.log(`Event type: ${eventType}\nEvent is cancelable: ${isCancelable}\nParent element is: ${parentElement}`);
    this.userInput.set("");
    elementRef.value = "";
  }

  public uploadFile(): void { }

  public summarize(): void { }

  public translate(): void { }
}
