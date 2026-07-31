import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
export const resend = apiKey ? new Resend(apiKey) : null;

export const FROM_EMAIL = process.env.WAITLIST_FROM_EMAIL || "hello@sapioos.com.au";
export const NOTIFY_EMAIL = process.env.WAITLIST_NOTIFY_EMAIL || "kevinmalana@gmail.com";
