import AppLogoIcon from '@/components/app-logo-icon';
import Images from '@/themes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <>
        {/* <div className="flex min-h-svh flex-col items-start justify-center gap-6 p-6 md:p-10"> */}
        
            {/* </div> */}
            <div className='flex flex-col items-center justify-center min-h-svh'>
            <Link href={route('home')} className=" absolute top-0 left-0 p-4 gap-2 font-medium">
                <div className="mb-1 flex h-auto items-center justify-center rounded-md">
                    <AppLogoIcon className="size-12 w-30 fill-current text-[var(--foreground)] dark:text-white" />
                </div>
            </Link>
                <div className="bg-white p-4 rounded-[24px] w-[480px]">
                    <div className="flex flex-col gap-8">
                        <div className="flex flex-col items-center gap-4 mt-8">
                            <img src={Images.movingmindz} width={250} height={250} />
                            <div className="space-y-2 text-center">
                                <h1 className="text-[28px] text-black font-semibold">{title}</h1>
                                <p className="text-muted-foreground text-center text-[#464B53] text-sm">{description}</p>
                            </div>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
