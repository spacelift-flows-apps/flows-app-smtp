export interface SmtpAppConfig {
  host: string;
  port?: number;
  secure?: boolean;
  user: string;
  password: string;
  authTimeout?: number;
  allowUnauthorizedTls?: boolean;
}

export interface EmailMessage {
  from: string;
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachment[];
}

export interface EmailAttachment {
  filename: string;
  content?: string;
  path?: string;
  contentType?: string;
}

export interface EmailSentResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
  pending: string[];
  response: string;
}
