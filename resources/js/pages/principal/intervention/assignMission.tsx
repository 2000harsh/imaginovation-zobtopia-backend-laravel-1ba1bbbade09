
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import MissionPreviewSection from '@/components/assignMission/missionPreviewSection';
import AssignForm from '@/components/assignMission/assignForm';

export default function AssignMission({ latestAssignedMissions, group }: any) {
    const page = usePage();
    const urlSegments = page.url.split('/');
    const groupId = urlSegments[urlSegments.length - 1].split('?')[0];

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: route('principal.intervention.index') },
        { title: 'Group Detail', href: route('principal.intervention.show', { id: groupId }) },
        { title: 'Assign Mission', href: route('principal.intervention.search-mission', { group_id: groupId }) },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Assign Mission" />
            <MissionPreviewSection missions={latestAssignedMissions}/>
            <AssignForm missions={latestAssignedMissions} group={group}/>
        </AppLayout>
    );
}
