import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";

export const emailConfig = {
  apiKey: process.env.RESEND_API_KEY,
  segmentId: process.env.RESEND_SEGMENT_ID,
  from: process.env.EMAIL_FROM ?? `${site.name} <hello@mujibulhaquetanim.dev>`,
  to: process.env.EMAIL_TO ?? site.email,
};

let client: Resend | null = null;
export function resend() {
  if (!emailConfig.apiKey) return null;
  client ??= new Resend(emailConfig.apiKey);
  return client;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function emailHtml(body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
<div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:28px">${body}</div>
<p style="font-size:12px;color:#64748b;margin-top:16px">${escapeHtml(site.name)}, ${escapeHtml(site.role)} &middot; <a href="${site.url}" style="color:#64748b">${site.url.replace("https://", "")}</a></p>
</div></body></html>`;
}
