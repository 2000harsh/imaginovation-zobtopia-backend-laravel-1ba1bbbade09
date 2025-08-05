import { Head } from '@inertiajs/react';
import LoginForm from '@/pages/auth/loginForm';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
    success?: string;
    error?: string;
    uid?: string;
}


export default function Login(
{
    status,
    canResetPassword,
    success,
    error,
    uid
}: LoginProps) {
    return (
        <AuthLayout title="WELCOME BACK!" description="" success={success} error={error} uid={uid}>
            <Head title="Teacher Login" />
            <LoginForm routeName="teacher.login" canResetPassword={canResetPassword} currentPortal='teacher' />
            {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}
        </AuthLayout>
    );
}
