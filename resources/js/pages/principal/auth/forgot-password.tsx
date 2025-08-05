// Components
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';
import Images from '@/themes';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthLayout from '@/layouts/auth-layout';

export default function ForgotPassword(
{
    status,
    success,
    error,
    uid
}: {
    status?: string;
    success?: string;
    error?: string;
    uid?: string;
}) {
    const { data, setData, post, processing, errors } = useForm<Required<{ login_email: string }>>({
        login_email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('principal.password.email'));
    };

    return (
        <AuthLayout title="FORGOT YOUR PASSWORD?" description="No worries! Enter your registered email address below, and we’ll send you a OTP to reset your password." success={success} error={error} uid={uid}>
            <Head title="Forgot password" />

            {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}

            <div className="space-y-6">
                <form className='flex flex-col' onSubmit={submit}>
                    <div className="grid gap-2">
                        <Input
                            id="login_email"
                            type="email"
                            name="login_email"
                            autoComplete="off"
                            icon={<img src={Images.mail} />}
                            value={data.login_email}
                            autoFocus
                            onChange={(e) => setData('login_email', e.target.value)}
                            placeholder="Email Address"
                            className='rounded-[96px] h-[46px] border-[#9197A1]'
                        />
                        <InputError message={errors.login_email} />
                    </div>

                    <div className="my-6 flex items-center justify-start">
                        <Button variant="primary" className="cursor-pointer hover:bg-white hover:text-[#1481DC] hover:border-[#1481DC] transition-colors duration-300 mt-4 w-full" tabIndex={4} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            GET OTP
                        </Button>
                    </div>
                    <TextLink className='no-underline text-[#1481DC] text-center text-[16px] font-bold' href={route('admin.login')}>LOG IN</TextLink>
                </form>
            </div>
        </AuthLayout>
    );
}
