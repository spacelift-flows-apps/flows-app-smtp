import nodemailer from "nodemailer";
import { SmtpAppConfig } from "./types";

export function createSmtpTransporter(config: SmtpAppConfig) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port || 587,
    secure: config.secure ?? false,
    auth: {
      user: config.user,
      pass: config.password,
    },
    connectionTimeout: config.authTimeout || 10000,
    greetingTimeout: config.authTimeout || 10000,
    socketTimeout: config.authTimeout || 10000,
    tls: {
      rejectUnauthorized: !config.allowUnauthorizedTls,
    },
  });
}
