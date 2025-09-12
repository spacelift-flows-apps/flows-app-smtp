import { defineApp } from "@slflows/sdk/v1";
import { blocks } from "./blocks/index";
import { createSmtpTransporter } from "./smtpConfig";
import { SmtpAppConfig } from "./types";

export const app = defineApp({
  name: "SMTP Email",
  installationInstructions: `
Connect to SMTP servers to send emails programmatically.

**For Gmail users:**
1. Host: <copyable>\`smtp.gmail.com\`</copyable>
2. Port: <copyable>\`587\`</copyable> (or <copyable>\`465\`</copyable> for SSL)
3. Enable 2-factor authentication in your Google account
4. Generate an App Password (not your regular password): 
   Google Account → Security → 2-Step Verification → App passwords
5. Use your email address and the app password

**For Outlook/Hotmail users:**
1. Host: <copyable>\`smtp-mail.outlook.com\`</copyable>
2. Port: <copyable>\`587\`</copyable>
3. Use your email address and password

**General setup:**
1. Add your SMTP server host
2. Enter your email address
3. Enter your password or app-specific password
4. Configure port and security settings as needed
  `.trim(),

  blocks,

  async onSync({ app }) {
    // Test SMTP connection
    try {
      const transporter = createSmtpTransporter(app.config as SmtpAppConfig);
      const isVerified = await transporter.verify();

      if (isVerified) {
        return { newStatus: "ready" };
      } else {
        return { newStatus: "failed" };
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      console.error("SMTP connection test failed:", errorMessage);

      // Provide more specific error messages
      if (errorMessage.includes("ENOTFOUND")) {
        console.error("Host not found - check server address");
      } else if (errorMessage.includes("ECONNREFUSED")) {
        console.error("Connection refused - check host and port");
      } else if (errorMessage.includes("timeout")) {
        console.error("Connection timeout - check network/firewall");
      } else if (
        errorMessage.includes("authentication") ||
        errorMessage.includes("auth")
      ) {
        console.error("Authentication failed - check credentials");
      } else if (
        errorMessage.includes("certificate") ||
        errorMessage.includes("TLS")
      ) {
        console.error(
          "TLS/SSL error - check security settings or enable allowUnauthorizedTls",
        );
      } else {
        console.error("Unknown error, see above for details");
      }

      return { newStatus: "failed" };
    }
  },

  config: {
    host: {
      name: "SMTP Server Host",
      description: "SMTP server hostname (e.g., smtp.gmail.com)",
      type: "string",
      required: true,
      fixed: true,
    },
    user: {
      name: "Email Address",
      description: "Your email address for authentication",
      type: "string",
      required: true,
      fixed: true,
    },
    password: {
      name: "Password",
      description: "Your password or app-specific password",
      type: "string",
      required: true,
      sensitive: true,
    },
    port: {
      name: "Port",
      description: "SMTP server port",
      type: "number",
      required: false,
      default: 587,
    },
    secure: {
      name: "Use SSL",
      description: "Use SSL connection (typically for port 465)",
      type: "boolean",
      required: false,
      default: false,
    },
    authTimeout: {
      name: "Auth Timeout (ms)",
      description: "Authentication timeout in milliseconds",
      type: "number",
      required: false,
      default: 10000,
    },
    allowUnauthorizedTls: {
      name: "Allow Unauthorized TLS",
      description:
        "DANGER: Allow self-signed certificates. Only enable if you must use a server with invalid certificates. This reduces security.",
      type: "boolean",
      required: false,
      default: false,
    },
  },
});
