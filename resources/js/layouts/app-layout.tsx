import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';
import { type ReactNode, useEffect } from 'react';
import WebNotification from '@/components/web-notification';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    success?: string;
    error?: string;
    uid?: string;
    info?: string;
    warning?: string;
}

export default ({ children, breadcrumbs,success, error, info, warning, uid, ...props}: AppLayoutProps) => {
    useEffect(() => {
        console.log('In AppLayout');
    });
    return (
    <AppLayoutTemplate breadcrumbs={breadcrumbs} success={success} error={error} info={info} warning={warning} uid={uid}  {...props}>
        {children}
        <WebNotification />
    </AppLayoutTemplate>
    );
};
