import { AppBlock, events } from "@slflows/sdk/v1";
import { createSmtpTransporter } from "../smtpConfig";
import { SmtpAppConfig } from "../types";

export const sendEmail: AppBlock = {
  name: "Send Email",
  description: "Send an email via SMTP",
  category: "Email",

  inputs: {
    default: {
      name: "Email Content",
      description: "Email message details",
      config: {
        to: {
          name: "To",
          description: "Recipient email addresses",
          type: ["string"],
          required: true,
        },
        subject: {
          name: "Subject",
          description: "Email subject",
          type: "string",
          required: true,
        },
        cc: {
          name: "CC",
          description: "CC email addresses",
          type: ["string"],
          required: false,
        },
        bcc: {
          name: "BCC",
          description: "BCC email addresses",
          type: ["string"],
          required: false,
        },
        text: {
          name: "Text Content",
          description: "Plain text content",
          type: "string",
          required: false,
        },
        html: {
          name: "HTML Content",
          description: "HTML content",
          type: "string",
          required: false,
        },
      },
      onEvent: async ({ app, event }) => {
        const transporter = createSmtpTransporter(app.config as SmtpAppConfig);

        const { to, subject, cc, bcc, text, html } = event.inputConfig;

        const mailOptions = {
          subject,
          text,
          html,
          to: to.join(", "),
          cc: cc ? cc.join(", ") : undefined,
          bcc: bcc ? bcc.join(", ") : undefined,
          from: app.config.user,
        };

        const result = await transporter.sendMail(mailOptions);

        await events.emit({
          messageId: result.messageId,
          accepted: result.accepted,
          rejected: result.rejected,
          pending: result.pending,
          response: result.response,
        });
      },
    },
  },

  outputs: {
    default: {
      description: "Result of the email send operation",
      default: true,
      type: {
        type: "object",
        properties: {
          messageId: { type: "string" },
          accepted: { type: "array", items: { type: "string" } },
          rejected: { type: "array", items: { type: "string" } },
          pending: { type: "array", items: { type: "string" } },
          response: { type: "string" },
        },
        required: ["messageId", "accepted", "rejected", "pending", "response"],
      },
    },
  },
};
