import { resend } from "@/lib/resend";
import { ApiResponse } from "@/types/ApiResponse"
import VerificaitonEmail from "@/emails/VerificaitonEmail";

export async function SendVerificationEmail(username: string, email: string, verifyCode: string): Promise<ApiResponse> {
    try {
        await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
            to: email,
            subject: 'Verification Code',
            react: VerificaitonEmail({ username, otp: verifyCode }),
        });
        return { success: true, message: "Email sent successfully!" }
    } catch (error) {
        console.error("Failed to send email!", error);
        return { success: false, message: "Failed to send Email!" }
    }
}