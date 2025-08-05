import { MessageMenuContent } from '@/components/message-menu-content';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import Images from '@/themes';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { NotificationContent } from './notification-content';
import { useEffect, useState } from 'react';
import { useUnreadCount } from '@/hooks/useUnreadCount';


export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const page = usePage();
    const { auth } = page.props as any;

    const url = page.url;
    const prefix = url?.split('/')[1] || '';

    const currentUser =
        prefix === 'principal' ? auth.principal : prefix === 'teacher' ? auth.teacher : prefix === 'student' ? auth.student : auth.user;
    const getInitials = useInitials();

    const initials = getInitials(auth?.full_name);

    const currentPath = window.location.pathname;
    const [hideHeader, setHideHeader] = useState(true);

    useEffect(() => {
            const patterns = [/^\/student\/my-mission\/start\/\d+$/, /^\/student\/my-mission\/review\/\d+$/, /^\/student\/my-mission\/practice\/attempt\/\d+$/, /^\/student\/my-mission\/practice\/review\/\d+$/, /^\/principal\/intervention\/review-mission\/\d+\/\d+$/
]
         const shouldHideHeader = patterns.some((pattern) => pattern.test(currentPath));
    setHideHeader(!shouldHideHeader);
        },[currentPath])

    const shouldFetchCounts = prefix === 'teacher' || prefix === 'student';
    const { unreadWebNotificationCount, unreadMessageCount } = shouldFetchCounts
            ? useUnreadCount()
            : { unreadWebNotificationCount: 0, unreadMessageCount: 0 };

    return (
        <>
            {hideHeader && (<header className="border-sidebar-border/50 sticky top-0 z-99 flex h-16 h-19 shrink-0 items-center justify-between gap-2 border-b bg-black px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1 text-white" />
                    <div className="text-base font-bold text-white">Welcome, {auth?.full_name ?? 'Sir'}!</div>
                </div>
                <div className="flex items-center gap-3">
                    {/* Message Button */}
                    {prefix !== 'admin' && prefix !== 'teacher' && prefix !== 'student' && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="size-10 rounded-full bg-white p-2 hover:bg-white">
                                    <img src={Images.MessageIcon} alt="Messages" className="h-5 w-5" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <MessageMenuContent />
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}

                    {prefix === 'teacher' && (
                        <div className='bg-white relative rounded-[50%] p-2' onClick={() => router.visit(route('teacher.messages'))}>
                            <img src={Images.Chat} alt="Messages" />
                            {unreadMessageCount > 0 && (
                                <span className="absolute top-0 right-0 flex h-3 w-3 items-center justify-center rounded-full bg-red-600 text-xs text-white">

                                </span>
                            )}
                        </div>
                    )}

                    {prefix === 'student' && (
                        <div className='bg-white relative rounded-[50%] p-2' onClick={() => router.visit(route('student.messages'))}>
                            <img src={Images.Chat} alt="Messages" />
                            {unreadMessageCount > 0 && (
                                <span className="absolute top-0 right-0 flex h-3 w-3 items-center justify-center rounded-full bg-red-600 text-xs text-white">

                                </span>
                            )}
                        </div>
                    )}
                    <DropdownMenu>
                        {prefix != 'admin' && (
                        <DropdownMenuTrigger asChild>
                            <div className='bg-white relative rounded-[50%] p-2' onClick={() => router.visit(route('student.messages'))}>
                                <img src={Images.notification} alt="Notification" />
                                {unreadWebNotificationCount > 0 && (
                                    <span className="absolute top-0 right-0 flex h-3 w-3 items-center justify-center rounded-full bg-red-600 text-xs text-white">

                                    </span>
                                )}
                            </div>
                        </DropdownMenuTrigger>
                        )}
                        <DropdownMenuContent className="md:w-110 w-90" align='end'>
                            <NotificationContent />
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Profile Avatar */}
                    {prefix === 'student' ? (
                        <Link href={route('student.profile.view')} className="block size-10 rounded-full bg-[#C8E6FF]">
                            <Avatar className="size-10 overflow-hidden rounded-full">
                                <AvatarImage src={currentUser?.profile_image ?? Images.studentAvatar} alt={auth?.full_name} />
                                <AvatarFallback>{initials}</AvatarFallback>
                            </Avatar>
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="size-10 rounded-full p-0">
                                        <Avatar className="size-10 overflow-hidden rounded-full">
                                            <AvatarImage src={currentUser?.profile_image} alt={auth?.full_name} />
                                            <AvatarFallback>{initials}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end">
                                    <UserMenuContent user={auth?.full_name} />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    )}
                </div>
            </header>)}
        </>
    );
}
