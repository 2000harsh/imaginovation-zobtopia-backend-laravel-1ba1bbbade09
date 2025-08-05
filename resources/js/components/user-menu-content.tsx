import { DropdownMenuGroup, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import Images from '@/themes';
import { type User } from '@/types';
import { Link, usePage } from '@inertiajs/react';

interface UserMenuContentProps {
    user: User;
}

export function UserMenuContent({ user }: UserMenuContentProps) {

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
    const isAllowedToChangePassword =
        (prefix === 'principal' || prefix === 'teacher')
            ? currentUser?.is_allowed_to_change_password
            : true;

    const userMenuRoutes = [
        {
            label: 'My Profile',
            icon: Images.dropdownProfile,
            routeName: prefix + '.profile.edit',
        },
        ...(isAllowedToChangePassword
            ? [{
                label: 'Change Password',
                icon: Images.dropdownPassword,
                routeName: prefix + '.password.edit',
            }]
            : []),
        // Add more routes here if needed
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
