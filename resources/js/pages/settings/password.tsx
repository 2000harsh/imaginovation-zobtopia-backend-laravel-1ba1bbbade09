import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import Images from '@/themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { z } from "zod";

export default function Password({ success, error, uid }: { success?: any; error?: any; uid?: any }) {
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Change Password',
            href: '/settings/password',
        },
    ];

    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, post, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const passwordSchema = z.object({
        current_password: z.string().min(1, "Please enter current password"),
        password: z.string().min(1, "Please enter password"),
        password_confirmation: z.string().min(1, "Please enter confirm password"),
        }).refine((data) => data.password === data.password_confirmation, {
        message: "Passwords do not match",
        path: ["password_confirmation"],
    });

    const page = usePage();
    const url = page.url;
    const prefix = url?.split('/')[1] || '';

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();
        try {            
            passwordSchema.parse(data);
            post(route(prefix + '.password.change'), {
                preserveScroll: true,
                onSuccess: () => reset(),
                onError: (errors) => {
                    if (errors.password) {
                        reset('password', 'password_confirmation');
                        passwordInput.current?.focus();
                    }

                    if (errors.current_password) {
                        reset('current_password');
                        currentPasswordInput.current?.focus();
                    }
                },
            });
        } catch (err: any) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
                const newErrors = Object.fromEntries(
                    Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
                );
                setClientErrors(newErrors);
            } else {
                console.error('Unexpected error:', err); // helps with debugging
            }
        }
    };
    
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Profile settings" />
                <div className="space-y-6">
                    {/* <HeadingSmall title="Update password" description="Ensure your account is using a long, random password to stay secure" /> */}
                    <div className='border-box h-26 mb-6 flex w-full items-center justify-between overflow-hidden rounded-3xl border-4 bg-white p-6'>
                        <span className='text-black text-xl font-semibold'>Change Password</span>
                    </div>
                    <div className='bg-white flex w-full items-center p-4 border-border w-full border-b-3 mb-6 rounded-3xl border-4'>
                        <form onSubmit={updatePassword} className="space-y-6 w-full">
                            <div className="grid gap-2">

                                <Input
                                id="current_password"
                                ref={currentPasswordInput}
                                value={data.current_password}
                                onChange={(e) => setData('current_password', e.target.value)}
                                type="password"
                                className="mt-1 block border-[1px] border-[#9197A1] rounded-[96px] h-[56px]"
                                autoComplete="current-password"
                                placeholder="Current password"
                                icon={<img src={Images.lock} />}
                                toggleable
                                />
                                <InputError message={clientErrors.current_password || errors.current_password} />
                            </div>

                            <div className="flex gap-4">
                                <div className="w-1/2 grid gap-2">
                                <Input
                                    id="password"
                                    ref={passwordInput}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    type="password"
                                    className="mt-1 block border-[1px] border-[#9197A1] rounded-[96px] h-[56px]"
                                    autoComplete="new-password"
                                    placeholder="New password"
                                    icon={<img src={Images.lock} />}
                                    toggleable
                                />
                                <InputError message={clientErrors.password || errors.password} />
                                </div>

                                <div className="w-1/2 grid gap-2">
                                <Input
                                    id="password_confirmation"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    type="password"
                                    className="mt-1 block border-[1px] border-[#9197A1] rounded-[96px] h-[56px]"
                                    autoComplete="new-password"
                                    placeholder="Confirm password"
                                    icon={<img src={Images.lock} />}
                                    toggleable
                                />
                                <InputError message={clientErrors.password_confirmation || errors.password_confirmation} />
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button disabled={processing}>Save</Button>
                                <Button variant="secondary" disabled={processing} asChild>
                                    <Link href={route(prefix + '.dashboard')} >Cancel</Link>
                                </Button>
                                <Transition
                                show={recentlySuccessful}
                                enter="transition ease-in-out"
                                enterFrom="opacity-0"
                                leave="transition ease-in-out"
                                leaveTo="opacity-0"
                                >
                                <p className="text-sm text-neutral-600">Saved</p>
                                </Transition>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>
    );
}
