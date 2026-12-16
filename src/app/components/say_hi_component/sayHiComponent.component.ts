import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal
} from '@angular/core';
import { Router } from '@angular/router';
import { Footer } from '../../layout/footer/footer';
import { LanguageService } from '../../core/language/language.service';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEND_MAIL_URL = '/sendMail.php';

@Component({
  selector: 'app-say-hi-component',
  imports: [Footer],
  templateUrl: './sayHiComponent.component.html',
  styleUrl: './sayHiComponent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SayHiComponent {
  private readonly router = inject(Router);
  readonly lang = inject(LanguageService);

  readonly name = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly privacyAccepted = signal(false);

  readonly nameTouched = signal(false);
  readonly emailTouched = signal(false);
  readonly messageTouched = signal(false);
  readonly privacyTouched = signal(false);

  readonly isSending = signal(false);
  readonly sendSuccess = signal(false);
  readonly sendError = signal(false);

  readonly nameValid = computed(() => this.name().trim().length > 0);
  readonly emailValid = computed(() => EMAIL_PATTERN.test(this.email().trim()));
  readonly messageValid = computed(() => this.message().trim().length > 0);
  readonly privacyValid = computed(() => this.privacyAccepted());

  readonly showNameError = computed(() => this.nameTouched() && !this.nameValid());
  readonly showEmailError = computed(() => this.emailTouched() && !this.emailValid());
  readonly showMessageError = computed(() => this.messageTouched() && !this.messageValid());
  readonly showPrivacyError = computed(() => this.privacyTouched() && !this.privacyValid());

  readonly canSubmit = computed(
    () =>
      this.nameValid() &&
      this.emailValid() &&
      this.messageValid() &&
      this.privacyValid() &&
      !this.isSending()
  );

  /**
   * Updates the name field from the input event.
   * @param event - The input event from the name field
   */
  onNameInput(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
    this.clearSendFeedback();
  }

  /**
   * Updates the email field from the input event.
   * @param event - The input event from the email field
   */
  onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    this.clearSendFeedback();
  }

  /**
   * Updates the message field from the input event.
   * @param event - The input event from the message field
   */
  onMessageInput(event: Event): void {
    this.message.set((event.target as HTMLTextAreaElement).value);
    this.clearSendFeedback();
  }

  /**
   * Updates the privacy checkbox and marks it as touched.
   * @param event - The change event from the privacy checkbox
   */
  onPrivacyChange(event: Event): void {
    this.privacyAccepted.set((event.target as HTMLInputElement).checked);
    this.privacyTouched.set(true);
    this.clearSendFeedback();
  }

  /**
   * Marks the name field as touched when it loses focus.
   */
  onNameBlur(): void {
    this.nameTouched.set(true);
  }

  /**
   * Marks the email field as touched when it loses focus.
   */
  onEmailBlur(): void {
    this.emailTouched.set(true);
  }

  /**
   * Marks the message field as touched when it loses focus.
   */
  onMessageBlur(): void {
    this.messageTouched.set(true);
  }

  /**
   * Marks the privacy checkbox as touched when it loses focus.
   */
  onPrivacyBlur(): void {
    this.privacyTouched.set(true);
  }

  /**
   * Opens the privacy policy route from the form link.
   * @param event - The click event from the privacy link
   * @returns Promise that resolves after navigation finished
   */
  async onPrivacyClick(event: Event): Promise<void> {
    event.preventDefault();
    await this.router.navigate(['/privacy-policy']);
  }

  /**
   * Validates the form and starts sending when all fields are valid.
   * @param event - The submit event from the contact form
   * @returns Promise that resolves when submit handling finished
   */
  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.touchAll();
    this.clearSendFeedback();

    if (!this.canSubmit()) {
      return;
    }

    await this.sendMail();
  }

  /**
   * Builds the JSON payload for the contact mail request.
   * @returns Trimmed name, email and message values
   */
  private buildPayload(): { name: string; email: string; message: string } {
    return {
      name: this.name().trim(),
      email: this.email().trim(),
      message: this.message().trim()
    };
  }

  /**
   * Posts the contact form payload to the mail endpoint.
   * @returns Promise that resolves to true when the server reports success
   */
  private async postMail(): Promise<boolean> {
    const response = await fetch(SEND_MAIL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.buildPayload())
    });
    const result = (await response.json().catch(() => null)) as {
      success?: boolean;
    } | null;

    return response.ok && !!result?.success;
  }

  /**
   * Applies success or error feedback based on the mail response.
   * @param ok - Whether the mail request succeeded
   */
  private handleMailResponse(ok: boolean): void {
    if (ok) {
      this.sendSuccess.set(true);
      this.resetForm();
      return;
    }

    this.sendError.set(true);
  }

  /**
   * Sends the contact form and updates loading and feedback state.
   * @returns Promise that resolves when the send attempt finished
   */
  private async sendMail(): Promise<void> {
    this.isSending.set(true);

    try {
      this.handleMailResponse(await this.postMail());
    } catch {
      this.sendError.set(true);
    } finally {
      this.isSending.set(false);
    }
  }

  /**
   * Clears all form fields and touched flags after a successful send.
   */
  private resetForm(): void {
    this.name.set('');
    this.email.set('');
    this.message.set('');
    this.privacyAccepted.set(false);
    this.nameTouched.set(false);
    this.emailTouched.set(false);
    this.messageTouched.set(false);
    this.privacyTouched.set(false);
  }

  /**
   * Hides success and error messages for the contact form.
   */
  private clearSendFeedback(): void {
    this.sendSuccess.set(false);
    this.sendError.set(false);
  }

  /**
   * Marks every contact form field as touched for validation display.
   */
  private touchAll(): void {
    this.nameTouched.set(true);
    this.emailTouched.set(true);
    this.messageTouched.set(true);
    this.privacyTouched.set(true);
  }
}
