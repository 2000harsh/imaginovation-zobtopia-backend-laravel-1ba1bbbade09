import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Images from '@/themes';
import { useForm, usePage } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

type LoginFormProps = {
    routeName: string;
    canResetPassword?: boolean;
    currentPortal: string;
};

export default function LoginForm({ routeName, canResetPassword, currentPortal }: LoginFormProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const { props } = usePage();

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route(routeName), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <form className="flex flex-col gap-6" onSubmit={submit}>
            <div className="grid gap-6">
                {/* Email */}
                <div className="grid gap-2">
                    <Input
                        id="email"
                        type="email"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="email"
                        icon={<img src={Images.mail} />}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="Email Address"
                        className="h-[46px] rounded-[96px] border-[#9197A1]"
                    />
                    <InputError message={errors.email || props.errors?.email} />
                </div>

                {/* Password */}
                <div className="grid gap-2">
                    <Input
                        id="password"
                        type="password"
                        required
                        tabIndex={2}
                        autoComplete="current-password"
                        icon={<img src={Images.lock} />}
                        toggleable
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="Password"
                        className="h-[46px] rounded-[96px] border-[#9197A1]"
                    />
                    <InputError message={errors.password} />
                </div>

                {/* Remember Me */}
                <div className="flex items-center space-x-3">
                    <Checkbox
                        id="remember"
                        name="remember"
                        checked={data.remember}
                        onClick={() => setData('remember', !data.remember)}
                        tabIndex={3}
                    />
                    <Label htmlFor="remember">Remember me on this device</Label>
                </div>

                {/* Submit Button */}
                <Button
                    variant="primary"
                    type="submit"
                    className="mt-4 w-full cursor-pointer transition-colors duration-300 hover:border-[#1481DC] hover:bg-white hover:text-[#1481DC]"
                    tabIndex={4}
                    disabled={processing}
                >
                    {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                    LOGIN
                </Button>

                {/* Forgot Password */}
                {canResetPassword && (
                    <TextLink
                        href={route(currentPortal + '.password.request')}
                        className="text-center text-[16px] font-bold text-[#1481DC] no-underline"
                        tabIndex={5}
                    >
                        FORGOT PASSWORD?
                    </TextLink>
                )}
                <div className="flex w-full items-center px-16">
                    <div className="flex-grow border-t border-gray-600"></div>
                    <span className="mx-4 text-gray-600">or</span>
                    <div className="flex-grow border-t border-gray-600"></div>
                </div>

                <div className='flex gap-4'>
                    {currentPortal != 'admin' && (
                        <a
                            href={route(currentPortal + '.google-redirect')}
                            className="flex justify-center text-center text-[16px] font-bold text-[#1481DC] no-underline"
                            tabIndex={6}
                        >
                            <img src={Images.googleLogin} />
                        </a>
                    )}
                    {currentPortal != 'admin' && (
                        <a
                            // href={route(currentPortal + '.google-redirect')}
                            className="flex justify-center text-center text-[16px] font-bold text-[#1481DC] no-underline"
                            tabIndex={7}
                        >
                            <img src={Images.clever} />
                        </a>
                    )}
                    {currentPortal != 'admin' && (
                        <a
                            // href={route(currentPortal + '.google-redirect')}
                            className="flex justify-center text-center text-[16px] font-bold text-[#1481DC] no-underline"
                            tabIndex={8}
                        >
                            <img src={Images.classLink} />
                        </a>
                    )}
                </div>
            </div>
        </form>
    );
}
