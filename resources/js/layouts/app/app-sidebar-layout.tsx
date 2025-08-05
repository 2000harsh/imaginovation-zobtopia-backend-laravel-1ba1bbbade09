import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { Breadcrumbs } from '@/components/breadcrumbs';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { router } from '@inertiajs/react';
import { type PropsWithChildren, useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
    success,
    error,
    info,
    warning,
    uid,
}: PropsWithChildren<{
    breadcrumbs?: BreadcrumbItem[];
    success?: string;
    error?: string;
    info?: string;
    warning?: string;
    uid?: string;
}>) {
    useEffect(() => {
        {
            error && toast.error(error);
        }
        {
            success && toast.success(success);
        }
        {
            info && toast.info(info);
        }
        {
            warning && toast.warning(warning);
        }
    }, [uid, error, success, info, warning]);
    const currentPath = window.location.pathname;
    const currentPath2 = window.location.pathname;
    const currentPath3 = window.location.pathname;
    const [isVisible, setIsVisible] = useState(true);
    const [isBradeCrumbsVisible, setIsBradeCrumbsVisible] = useState(true);
    const [OnlyBreadCrumbsHidden, setOnlyBreadCrumbsHidden] = useState(true);

    useEffect(() => {
        const hiddenBreadcrumbs = ['/student/detail-screen', '/student/edit-avatar', '/student/edit-theme', '/student/dashboard', '/student/my-mission/mission-details'];
        if (hiddenBreadcrumbs.includes(currentPath3)) {
            setOnlyBreadCrumbsHidden(false);
        } else {
            setOnlyBreadCrumbsHidden(true);
        }
    }, [currentPath3]);

    useEffect(() => {
        const hiddenPages = [
            '/admin/dashboard',
            '/teacher/dashboard',
            '/student/start-mission',
            '/student/my-victory',
            '/student/dashboard',
            '/student/messages',
            '/principal/dashboard',
            '/student/my-mission',
            '/student/settings/profile',
        ];

        const patterns = [/^\/student\/my-mission\/start\/\d+$/, /^\/student\/my-mission\/review\/\d+$/, /^\/student\/my-mission\/practice\/attempt\/\d+$/, /^\/student\/my-mission\/practice\/review\/\d+$/, /^\/principal\/intervention\/review-mission\/\d+\/\d+$/
];

        const isHiddenPath = hiddenPages.includes(currentPath2);
        const matchesPattern = patterns.some((pattern) => pattern.test(currentPath));

        setIsBradeCrumbsVisible(!(isHiddenPath || matchesPattern));
    }, [currentPath2, currentPath]);

    useEffect(() => {
        const hiddenPaths = [
            '/admin/dashboard',
            '/admin/school',
            '/admin/principal',
            '/admin/teacher',
            '/admin/student',
            '/admin/mission',
            '/admin/grade',
            '/admin/class',
            '/admin/quote',
            '/admin/tutorial',
            '/admin/faq',
            '/admin/cms',
            '/admin/settings/profile',
            '/admin/settings/password',
            '/student/start-mission',
            '/principal/settings/profile',
            '/teacher/settings/profile',
            '/teacher/settings/password',
            '/principal/settings/password',
            '/student/dashboard',
            '/principal/dashboard',
            '/teacher/dashboard',
        ];
        if (hiddenPaths.includes(currentPath)) {
            setIsVisible(false);
        } else {
            setIsVisible(true);
        }
    }, [currentPath]);

    const handleBack = () => {
        const firstSegment = currentPath.split('/').filter(Boolean)[0];
        if (breadcrumbs.length === 0) {
            router.visit('/' + firstSegment + '/dashboard');
        }
        if (breadcrumbs && breadcrumbs.length == 1) {
            router.visit('/' + firstSegment + '/dashboard');
        }
        if (breadcrumbs && breadcrumbs.length > 1) {
            const lastBreadcrumb = breadcrumbs[breadcrumbs.length - 2];
            router.visit(lastBreadcrumb.href);
        }
    };

    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                <div className="p-6 flex-grow flex flex-col">
                    {isBradeCrumbsVisible && (
                        <div className="mb-6 flex gap-[6px]">
                            {isVisible && (
                                <div
                                    className="border-border flex items-center h-14 cursor-pointer items-center justify-between rounded-full border-b-3 bg-white p-[0.25rem] gap-2"
                                    onClick={handleBack}
                                >
                                    <img src={Images.backArrow} className="w-10 h-10 object-contain align-middle" />
                                    <span className="text-dark font-teachers text-base font-medium pr-4 block flex-1">Back</span>
                                </div>
                            )}
                            {OnlyBreadCrumbsHidden && (
                                <div className="border-border flex h-14 w-full items-center justify-start rounded-full border-b-3 bg-white px-4 text-neutral-500">
                                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                                </div>
                            )}
                        </div>
                    )}

                    {children}
                </div>
                <ToastContainer theme="colored" autoClose={5000} />
            </AppContent>
        </AppShell>
    );
}
