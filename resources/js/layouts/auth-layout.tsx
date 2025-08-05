import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';
import { ToastContainer, toast } from "react-toastify";
import { useEffect} from 'react';

export default function AuthLayout(
{
    children,
    title,
    description,
    success,
    error,
    uid,
    ...props

}: {
    children: React.ReactNode;
    title: string;
    description: string
    success?: string;
    error?: string;
    uid?: string;
}) {
    useEffect(() => {
        {
            error && toast.error(error);
        }
        {
            success && toast.success(success);
        }
    }, [uid, error, success]);
    return (
        <div className="bg-[url('/resources/images/login-bg.png')] bg-cover bg-no-repeat min-h-screen">
            <ToastContainer theme="colored" autoClose={5000} />
            <AuthLayoutTemplate title={title} description={description} {...props}>
                {children}
            </AuthLayoutTemplate>
        </div>
    );
}
