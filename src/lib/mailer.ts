import nodemailer from "nodemailer";

/**
 * Sends website form submissions to the company mailbox over SMTP.
 *
 * Configure in Vercel → Project → Settings → Environment Variables:
 *   SMTP_USER  mailbox address, e.g. operations@atlasexpresstransport.com
 *   SMTP_PASS  mailbox password
 *   SMTP_HOST  optional, default smtpout.secureserver.net (GoDaddy Professional Email)
 *   SMTP_PORT  optional, default 465 (SSL). Use 587 for STARTTLS.
 *   MAIL_TO    optional, where submissions go (default: SMTP_USER)
 */

export type Row = [label: string, value: string | undefined | null];
export type MailAttachment = { filename: string; content: Buffer; contentType?: string };

export class MailerNotConfigured extends Error {}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendLeadEmail(opts: {
  subject: string;
  heading: string;
  replyTo: string;
  rows: Row[];
  attachments?: MailAttachment[];
}) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new MailerNotConfigured("SMTP_USER / SMTP_PASS are not set");

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtpout.secureserver.net",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 20_000,
  });

  const rows = opts.rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "") as [string, string][];
  const text = [opts.heading, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#111">
  <h2 style="margin:0 0 12px;color:#f05a0a">${esc(opts.heading)}</h2>
  <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="border-bottom:1px solid #eee;font-weight:bold;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("\n    ")}
  </table>
  <p style="font-size:12px;color:#666;margin-top:16px">Sent from the website form at atlasexpresstransport.com. Reply to this email to answer the customer directly.</p>
</div>`;

  await transport.sendMail({
    from: { name: "Atlas Express Website", address: user },
    to: process.env.MAIL_TO || user,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text,
    html,
    attachments: opts.attachments,
  });
}
