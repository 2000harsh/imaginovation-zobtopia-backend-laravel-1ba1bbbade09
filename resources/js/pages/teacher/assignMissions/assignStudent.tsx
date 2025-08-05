import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import MissionPreviewSection from '@/components/assignMission/missionPreviewSection';
import AssignForm from '@/components/assignMission/assignFormTeacher';

export default function AssignMission({ latestAssignedMissions, group, students, options }: any) {
    const page = usePage();
    const urlSegments = page.url.split('/');
    const groupId = urlSegments[urlSegments.length - 1].split('?')[0];

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Assign Mission', href: route('teacher.assign-mission.index') },
        { title: 'Assign Student', href: route('teacher.assign-mission.assign-student', { group_id: groupId }) },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Assign Student" />
            <MissionPreviewSection missions={latestAssignedMissions} />
            <AssignForm missions={latestAssignedMissions} group={group} students={students} options={options} />
        </AppLayout>
    );
}
