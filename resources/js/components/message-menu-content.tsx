import { DropdownMenuGroup, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import Images from '@/themes';
import { Link, usePage } from '@inertiajs/react';

interface MessageMenuContentProps {
}

export function MessageMenuContent({  }: MessageMenuContentProps) {

    const page = usePage();
    const url = page.url;
    const prefix = url?.split('/')[1] || '';
    const { auth } = page.props as any;
    const currentUser =
            prefix === 'principal'
                ? auth.principal
                : prefix === 'teacher'
                    ? auth.teacher
                    : prefix === 'student'
                        ? auth.student
                        : auth.user;

    const userMenuRoutes = [
        {
            label: 'Sent Message',
            icon: Images.Chat,
            routeName: prefix + '.send-message',
        },
        {
            label: 'Sent Praise',
            icon: Images.dropdownProfile,
            routeName: prefix + '.send-praise',
        },
        {
            label: 'Sent Encouragement',
            icon: Images.dropdownProfile,
            routeName: prefix + '.send-encouragement',
        },
    ];
    const cleanup = useMobileNavigation();

    return (
        <>
            {userMenuRoutes.map((item, index) => (
                <DropdownMenuGroup key={index}>
                    <DropdownMenuItem asChild>
                        <Link
                            className="block w-full mb-2"
                            href={route(item.routeName)}
                            as="button"
                            prefetch
                            onClick={cleanup}
                        >
                            <img src={item.icon} width="22" />
                            <span className="text-[#9A9A9B]">{item.label}</span>
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            ))}
        </>
    );
}
