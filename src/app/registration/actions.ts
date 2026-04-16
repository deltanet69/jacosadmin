"use server"

import { createClient } from "@/lib/supabase/server"
import { Resend } from "resend"

// Generate random 8 character string
const generateTempPassword = () => {
  return Math.random().toString(36).slice(-8)
}

export async function submitRegistrationForm(formData: any) {
  try {
    const supabase = await createClient()
    const tempPassword = generateTempPassword()

    const paymentSlug = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    const deadline = new Date()
    deadline.setHours(deadline.getHours() + 24)

    // Insert to database and get the returned row (for ID)
    const { data: insertedData, error: dbError } = await supabase
      .from('registrations')
      .insert([
        {
          parent_name: formData.parentName,
          parent_email: formData.email,
          parent_phone: formData.phone,
          parent_address: formData.address,
          student_name: formData.studentName,
          date_of_birth: formData.dob || null,
          class_applied: formData.classApplied,
          declaration_agreed: formData.declarationAgreed,
          payment_bank: formData.paymentBank,
          unique_code: formData.uniqueCode.toString(),
          total_payment: formData.totalPayment,
          payment_slug: paymentSlug,
          payment_deadline: deadline.toISOString(),
          status: 'waiting_payment',
          temp_password: tempPassword,
          portal_access: false
        }
      ])
      .select()
      .single()

    if (dbError) {
      console.error("Database insert error:", dbError)
      return { success: false, error: dbError.message }
    }

    const regId = insertedData?.id

    const resend = new Resend(process.env.RESEND_API_KEY)

    try {
      const emailResponse = await resend.emails.send({
        from: `Admission Jacos <admission@jacos.id>`,
        to: [formData.email],
        bcc: [process.env.ADMIN_EMAIL || 'admission@jacos.id'],
        replyTo: 'admission@jacos.id',
        subject: `[JACOS] Complete Your Payment - ${regId}`,
        html: `
        <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px 20px; color: #1e293b; line-height: 1.6; border: 1px solid #e2e8f0; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="text-align: center; margin-bottom: 40px;">
            <div style="background-color: #0c1839; color: white; padding: 12px 24px; border-radius: 8px; display: inline-block; font-weight: 800; letter-spacing: 1px;">JACOS</div>
            <h1 style="color: #0f172a; font-size: 24px; margin-top: 24px; margin-bottom: 8px; font-weight: 800;">Complete Your Registration Payment</h1>
            <p style="color: #64748b; font-size: 15px; margin: 0;">Jakarta Cosmopolite Islamic School</p>
          </div>
          
          <p style="font-size: 16px;">Assalamu'alaikum <strong>${formData.parentName}</strong>,</p>
          <p style="font-size: 16px; color: #334155;">Terima kasih telah mendaftarkan <strong>${formData.studentName}</strong> di JACOS. Untuk melanjutkan proses pendaftaran (Registration ID: <strong><span style="color: #0c1839;">${regId}</span></strong>), silakan lakukan pembayaran sesuai dengan rincian berikut:</p>
          
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; margin: 24px 0; border-radius: 8px;">
            <p style="margin: 0 0 10px 0; color: #475569; font-size: 14px;">Total yang harus dibayar:</p>
            <p style="margin: 0 0 20px 0; color: #121312ff; font-size: 32px; font-weight: 800;">Rp ${formData.totalPayment.toLocaleString('id-ID')}</p>
            
            <p style="margin: 0 0 5px 0; color: #475569; font-size: 14px;">Transfer ke Rekening ${formData.paymentBank}:</p>
            <p style="margin: 0 0 5px 0; color: #0f172a; font-size: 24px; font-weight: 600;">${formData.paymentBank === 'BNI' ? '2028 500 224' : '555 555 5188'}</p>
            <p style="margin: 0; color: #64748b; font-size: 14px;">a.n Yayasan Cahaya Pembangunan Global Indonesia</p>
          </div>

          <div style="text-align: center; margin: 32px 0;">
            <a href="https://jacosadmission.vercel.app/registration/payment/${paymentSlug}" style="background-color: #0c1839; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block; font-size: 16px; box-shadow: 0 4px 6px -1px rgba(12, 24, 57, 0.2);">Upload Proof of Payment</a>
            <p style="margin-top: 12px; color: #ef4444; font-size: 13px; font-weight: 500;">Batas waktu upload: 24 Jam</p>
          </div>

          <h3 style="font-size: 18px; color: #0f172a; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px; margin-top: 40px; margin-bottom: 20px;">Portal Orang Tua (Akses Sementara)</h3>
          <p style="font-size: 15px; color: #334155;">Gunakan kredensial di bawah ini untuk mengakses portal orang tua. Akses penuh ke semua fitur akan diberikan setelah pembayaran terverifikasi.</p>
          
          <table style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <tr>
              <td style="padding: 16px; border-bottom: 1px solid #e2e8f0; font-weight: 600; width: 140px; color: #475569;">Email</td>
              <td style="padding: 16px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 500;">${formData.email}</td>
            </tr>
            <tr>
              <td style="padding: 16px; font-weight: 600; color: #475569;">Password</td>
              <td style="padding: 16px;"><span style="background-color: #e2e8f0; color: #0f172a; padding: 6px 12px; border-radius: 6px; font-family: monospace; font-size: 16px; font-weight: 600; letter-spacing: 2px;">${tempPassword}</span></td>
            </tr>
          </table>
          
          <p style="font-size: 14px; color: #64748b; margin-top: 8px; font-style: italic;">
            *Catatan: Anda dapat mengubah password ini di pengaturan portal setelah login.
          </p>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 40px 0;" />
          <p style="font-size: 13px; color: #94a3b8; text-align: center; line-height: 1.8;">
            Jika Anda memiliki pertanyaan, silakan hubungi tim Admission kami.<br/>
            &copy; ${new Date().getFullYear()} Jakarta Cosmopolite Islamic School
          </p>
        </div>
        `
      })

      console.log("Resend Email Response:", emailResponse)
      if (emailResponse.error) {
        console.error("Resend API Error details:", emailResponse.error)
      }
    } catch (emailError: any) {
      console.error("Email send exception:", emailError)
    }

    return { success: true, data: insertedData }
  } catch (err: any) {
    console.error("Server Action Error:", err)
    return { success: false, error: err?.message || "Unknown error occurred" }
  }
}
