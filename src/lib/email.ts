import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: "TeachBridge <noreply@teachbridge.app>",
      to: [to],
      subject,
      html,
    })

    if (error) {
      console.error("Email error:", error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error("Email error:", error)
    return { success: false, error }
  }
}

export function getVerificationEmail(code: string, name: string) {
  return {
    subject: "Verify your TeachBridge account",
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #fcf9f8;">
        <div style="background: white; border-radius: 16px; padding: 40px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <h1 style="color: #381298; font-size: 24px; margin-bottom: 16px;">Welcome to TeachBridge, ${name}!</h1>
          <p style="color: #484553; font-size: 16px; line-height: 1.6;">Please verify your email address to get started.</p>
          <div style="background: #f6f3f2; border-radius: 12px; padding: 24px; text-align: center; margin: 24px 0;">
            <code style="font-size: 32px; font-weight: 700; color: #381298; letter-spacing: 8px;">${code}</code>
          </div>
          <p style="color: #797584; font-size: 14px;">This code expires in 10 minutes.</p>
        </div>
      </div>
    `,
  }
}

export function getAcceptanceEmail(studentName: string, institutionName: string) {
  return {
    subject: `Congratulations! You've been accepted by ${institutionName}`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #fcf9f8;">
        <div style="background: white; border-radius: 16px; padding: 40px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <h1 style="color: #006d34; font-size: 24px; margin-bottom: 16px;">Congratulations, ${studentName}!</h1>
          <p style="color: #484553; font-size: 16px; line-height: 1.6;">
            You have been accepted for a placement at <strong>${institutionName}</strong>.
          </p>
          <p style="color: #484553; font-size: 16px; line-height: 1.6;">
            Please log in to your TeachBridge dashboard to download your acceptance letter and view further instructions.
          </p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/student/applications" 
             style="display: inline-block; background: #381298; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">
            View Application
          </a>
        </div>
      </div>
    `,
  }
}