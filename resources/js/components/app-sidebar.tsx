import { NavMain } from '@/components/nav-main';
import { Button } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet';
import { Sidebar, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import Images from '@/themes';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import LogOutModal from './logout-modal';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
        icon: <img src={Images.TeacherDachboard}  />,
    },
    {
        title: 'Schools',
        href: '/admin/school',
        icon: <img src={Images.adminSchool}  />,
    },
    {
        title: 'Principals',
        href: '/admin/principal',
        icon: <img src={Images.adminPrincipal}  />,
    },
    {
        title: 'Teachers',
        href: '/admin/teacher',
        icon: <img src={Images.adminPrincipal}  />,
    },
    {
        title: 'Students',
        href: '/admin/student',
        icon: <img src={Images.Students}  />,
    },
    {
        title: 'Missions',
        href: '/admin/mission',
        icon: <img src={Images.studentMission}  />,
    },
    {
        title: 'Grade Levels',
        href: '/admin/grade',
        icon: <img src={Images.adminGradeLevel}  />,
    },
    {
        title: 'Quote',
        href: '/admin/quote',
        icon: <img src={Images.adminquote}  />,
    },
    {
        title: 'Tutorial',
        href: '/admin/tutorial',
        icon: <img src={Images.admintutorials}  />,
    },
    {
        title: 'FAQ Management',
        href: '/admin/faq',
        icon: <img src={Images.adminHelpsupport}  />,
    },
    {
        title: 'CMS Management',
        href: '/admin/cms',
        icon: <img src={Images.adminHelpsupport}  />,
    },
];

const principalNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/principal/dashboard',
        icon: <img src={Images.PrincipalDashboard}  />,
    },
    {
        title: 'Students',
        href: '/principal/student',
        icon: <img src={Images.Students}  />,
    },
    {
        title: 'Intervention',
        href: '/principal/intervention',
        icon: <img src={Images.Intervention} />,
    },
    {
        title: 'Manage Teachers',
        href: '/principal/manage-teacher',
        icon: <img src={Images.Teacher}  />,
    },
    {
        title: 'Manage Students',
        href: '/principal/manage-student',
        icon: <img src={Images.ManageStudent} />,
    },
    {
        title: 'Help/Support',
        href: '/principal/help-support',
        icon: <img src={Images.HelpSupportSVG} />,
    },
];

const teacherNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/teacher/dashboard',
        icon: <img src={Images.TeacherDachboard}  />,
    },
    {
        title: 'Assign Missions',
        href: '/teacher/assign-mission',
        icon: <img src={Images.AssignMission} />,
    },
    {
        title: 'Class Progress',
        href: '/teacher/class-progress',
        icon: <img src={Images.ClassProgram} />,
    },
    {
        title: 'Help/Support',
        href: '/teacher/help-support',
        icon: <img src={Images.HelpSupportSVG} />,
    }
];

const studentNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/student/dashboard',
        icon: <img src={Images.TeacherDachboard}  />,
    },
    {
        title: 'My Missions',
        href: '/student/my-mission',
        icon: <img src={Images.studentMission} />,
    },
    {
        title: 'My Victories',
        href: '/student/my-victory',
        icon: <img src={Images.studentSidebarVictory} />,
    },
    {
        title: 'Help/Support',
        href: '/student/help-support',
        icon: <img src={Images.HelpSupportSVG} />,
    }
]

export function AppSidebar() {
    const { url } = usePage();
    const prefix = url.split('/')[1];
    const cleanup = useMobileNavigation();
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const navItems = prefix === 'principal'
            ? principalNavItems
            : prefix === 'teacher'
                ? teacherNavItems
                : prefix === 'student'
                    ? studentNavItems
                    : mainNavItems;
    const logoutRoute =
        prefix === 'principal'
            ? 'principal.logout'
            : prefix === 'teacher'
                ? 'teacher.logout'
                : prefix === 'student'
                    ? 'student.logout'
                    : 'admin.logout';

    const currentPath = window.location.pathname;
    const [hideSidebar, setHideSidebar] = useState(true);

    useEffect(() => {
        const patterns = [/^\/student\/my-mission\/start\/\d+$/, /^\/student\/my-mission\/review\/\d+$/, /^\/student\/my-mission\/practice\/attempt\/\d+$/, /^\/student\/my-mission\/practice\/review\/\d+$/, /^\/principal\/intervention\/review-mission\/\d+\/\d+$/
]
         const shouldHideSidebar = patterns.some((pattern) => pattern.test(currentPath));
    setHideSidebar(!shouldHideSidebar);
    },[currentPath])

    return (
        <>
        {hideSidebar && (<Sidebar collapsible="icon" variant="inset">
                <SheetHeader className="flex h-19 items-center justify-center bg-black text-left">
                    <Link href={prefix + "/dashboard"} prefetch>
                        {/* <AppLogo /> */}
                    </Link>
                </SheetHeader>

                <SidebarContent>
                    <NavMain items={navItems} />
                </SidebarContent>

                <SidebarFooter className="p-2 px-4 py-6">
                    <Button variant="secondary" className="h-13 text-base text-[#767D89]" onClick={() => setShowLogoutConfirm(true)}>
                        Log out
                    </Button>
                </SidebarFooter>

                {showLogoutConfirm && (
                    <LogOutModal
                        isOpen={showLogoutConfirm}
                        onClose={() => setShowLogoutConfirm(false)}
                        title="Are You Sure You Want to Logout?"
                        description="Don't worry, your progress and updates are saved securely."
                        type="warning"
                        actions={
                            <>
                                <Button variant="secondary" className="px-16" onClick={() => setShowLogoutConfirm(false)}>
                                    Cancel
                                </Button>
                                <Button className="px-10">
                                    <Link href={route(logoutRoute)} method="post" as="button" onClick={cleanup}>
                                        Confirm Logout
                                    </Link>
                                </Button>
                            </>
                        }
                    />
                )}
            </Sidebar>)}
        </>
    );
}
