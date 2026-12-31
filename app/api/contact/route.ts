import { z } from 'zod'
import nodemailer from 'nodemailer'

const recipient = 'shivprasadsatpute8888@gmail.com'

const enquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().default(''),
  interest: z.string().trim().max(100).optional().default(''),
  message: z.string().trim().max(1500).optional().default(''),
})

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Request origin is not allowed.' }, { status: 403 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const result = enquirySchema.safeParse(payload)
  if (!result.success) {
    return Response.json({ error: 'Please check the enquiry details and try again.' }, { status: 400 })
  }

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) {
    console.error('Contact email is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD.')
    return Response.json({ error: 'Email delivery is not configured yet.' }, { status: 503 })
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
  })

  try {
    const { name, email, phone, interest, message } = result.data
    await transporter.sendMail({
      from: user,
      to: recipient,
      replyTo: email,
      subject: 'New website enquiry — Venkateshwara Health & Fitness Club',
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Interested in: ${interest || 'Not specified'}`,
        '',
        'Goals / message:',
        message || 'Not provided',
      ].join('\n'),
    })
  } catch (error) {
    console.error('Failed to send contact enquiry:', error instanceof Error ? error.message : 'Unknown SMTP error')
    return Response.json({ error: 'The enquiry could not be sent. Please try again later.' }, { status: 502 })
  }

  return Response.json({ ok: true })
}
