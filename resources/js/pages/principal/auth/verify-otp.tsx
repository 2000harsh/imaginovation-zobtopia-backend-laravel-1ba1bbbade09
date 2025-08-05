// Components
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';
import Images from '@/themes';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthLayout from '@/layouts/auth-layout';

export default function VerifyOTP(
{
    login_email,
    status,
    success,
    error,
    uid
}: {
    login_email: string;
    status?: string;
    success?: string;
    error?: string;
    uid?: string;
}) {
    const { data, setData, post, processing, errors } = useForm({
        login_email: login_email || '',
        otp: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('principal.otp.verify'));
    };

    return (
        <AuthLayout title="VERIFY YOUR ACCOUNT" description="We've sent a 6-digit OTP to your registered email address. Please enter the OTP below to verify your account." success={success} error={error} uid={uid}>
            <Head title="Verify OTP" />

            {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}

            <div className="space-y-6">
                <form className='flex flex-col' onSubmit={submit}>
                    <div className="grid gap-2">
                        <Input
                            id="otp"
                            type="text"
                            name="otp"
                            maxLength={6}
                            autoComplete="off"
                            icon={<img src={Images.mail} />}
                            value={data.otp}
                            autoFocus
                            onChange={(e) => setData('otp', e.target.value)}
                            placeholder="Email OTP"
                            className='rounded-[96px] h-[46px] border-[#9197A1]'
                        />
                        <InputError message={errors.otp} />
                    </div>

                    <Input type="hidden" name="login_email" value={data.login_email} />

                    <div className="my-6 flex items-center justify-start">
                        <Button variant="primary" className="cursor-pointer hover:bg-white hover:text-[#1481DC] hover:border-[#1481DC] transition-colors duration-300 mt-4 w-full" tabIndex={4} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            VERIFY
                        </Button>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}
