import { Html, Button } from "@react-email/components";

type VerificationEmailProps = {
    username: string,
    otp: string
}

export function VerificaitonEmail({ username, otp }: VerificationEmailProps) {
    // const { url } = props;

    return (
        <Html lang="en">
            <Button>Click me</Button>
        </Html>
    );
}

export default VerificaitonEmail;