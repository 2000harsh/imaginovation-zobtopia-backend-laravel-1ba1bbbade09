import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import MissionPreviewSection from '@/components/assignMission/missionPreviewSection';
import AssignForm from '@/components/assignMission/assignFormTeacher';

export default function AssignMission({ latestAssignedMissions, group, students, mission }: any) {
    const page = usePage();
    const urlSegments = page.url.split('/');
    const groupId = urlSegments[urlSegments.length - 1].split('?')[0];

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Assign Mission', href: route('teacher.class-progress.index') },
        { title: 'Assign Student', href: route('teacher.class-progress.edit', { mission_id: mission.id }) },
    ];
    const assignedStudents = group?.students ?? []
    console.log('students', students)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Mission" />
            <MissionPreviewSection missions={latestAssignedMissions} />
            <AssignForm missions={latestAssignedMissions} group={group} students={students} assignedStudents={assignedStudents} />
        </AppLayout>
    );
}
