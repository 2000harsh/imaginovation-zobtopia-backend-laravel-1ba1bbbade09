import { SidebarInset } from '@/components/ui/sidebar';
import { usePage } from '@inertiajs/react';
import * as React from 'react';
import ThemeBgProps from './theme-bg-props';
import Images from '@/themes';
import MissionBgProps from './mission-bg-props';

interface AppContentProps extends React.ComponentProps<'main'> {
    variant?: 'header' | 'sidebar';
}

export function AppContent({ variant = 'header', children, ...props }: AppContentProps) {
    const page = usePage();
    const theme = page?.props?.auth?.student?.activeTheme;
    const { url } = usePage();
    const prefix = url.split('/')[1];
    const fallbackGradient = 'from-[#D89FFE] to-[#A5D6FF]';
    const currentGradient = theme?.classes ?? fallbackGradient;

    const shouldShowThemeBg = currentGradient === fallbackGradient;

    const currentPath = window.location.pathname;
    const [changeBg, setChangeBg] = React.useState(true);

    React.useEffect(() => {
        const patterns = [/^\/student\/my-mission\/start\/\d+$/, /^\/student\/my-mission\/review\/\d+$/, /^\/student\/my-mission\/practice\/attempt\/\d+$/, /^\/student\/my-mission\/practice\/review\/\d+$/]
         const shouldChangeBg = patterns.some((pattern) => pattern.test(currentPath));
    setChangeBg(!shouldChangeBg);
    }, [currentPath]);

    if (variant === 'sidebar') {
        return (
            <>
                {changeBg ? (
                    <SidebarInset {...props} className={`relative z-0 bg-gradient-to-b ${currentGradient}`}>
                        {shouldShowThemeBg && prefix === 'student' ? <ThemeBgProps>{children}</ThemeBgProps> : children}
                    </SidebarInset>
                ) : (
                    <SidebarInset {...props}>
                        <div className="min-h-screen z-0 bg-gradient-to-b from-[#A5D6FF] to-[#70BEFF]">
                         <MissionBgProps>
                          {children}
                         </MissionBgProps>
                        </div>
                    </SidebarInset>
                )}
            </>
        );
    }

    return (
        <main className="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl" {...props}>
            {children}
        </main>
    );
}
