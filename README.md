# SMTP Email

## Description

Connect to SMTP servers to send emails programmatically. Supports Gmail, Outlook, and other SMTP-compatible email providers with comprehensive email composition options.

## Config

The app requires SMTP server credentials:

- **Host**: SMTP server hostname (e.g., `smtp.gmail.com`)
- **Port**: Server port (default: 587 for STARTTLS, or 465 for SSL)
- **User/Password**: Email credentials or app-specific passwords
- **TLS Security**: Configurable SSL/TLS settings (secure by default)

**For Gmail users**: Enable 2-factor authentication and generate an App Password instead of using your regular password.

**For Outlook/Hotmail users**: Use smtp-mail.outlook.com with port 587 and your regular credentials.

## Blocks

### `sendEmail`

- **Description**: Send emails with support for multiple recipients, CC/BCC, and both plain text and HTML content
- **Implementation**: Uses nodemailer to create SMTP connections with comprehensive error handling and delivery confirmation

**Configuration Options:**

- **To**: Recipient email addresses (required)
- **Subject**: Email subject line (required)
- **CC**: Carbon copy recipients (optional)
- **BCC**: Blind carbon copy recipients (optional)
- **Text Content**: Plain text email body (optional)
- **HTML Content**: Rich HTML email body (optional)

**Output**: Returns delivery status including message ID, accepted/rejected recipients, and server response

## Security

- TLS certificate validation enabled by default
- Sensitive credentials marked as sensitive in configuration
- Optional `allowUnauthorizedTls` setting for development environments
- Connection testing during app installation to validate credentials

## Testing

Configure with your SMTP credentials and use the sendEmail block to send a test message to yourself. Check the output for delivery confirmation and any rejected recipients.
