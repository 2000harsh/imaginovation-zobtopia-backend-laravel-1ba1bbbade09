import { Head } from '@inertiajs/react';
import LoginForm from './loginForm';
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
            <Head title="Login" />
            <LoginForm routeName="admin.login" canResetPassword={canResetPassword} currentPortal='admin'/>
            {status && <div className="mt-4 text-sm text-green-600 text-center">{status}</div>}
        </AuthLayout>
    );
}
