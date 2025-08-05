import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import MissionDetailQuestionList from '@/components/assignMission/missionDetailQuestionList';

export default function ViewTasks({ assignedMission }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Mission Progress', href: route('teacher.class-progress.index') },
        {
            title: 'Mission Detail',
            href: assignedMission?.id
                ? route('teacher.class-progress.show', { mission_id: assignedMission.id })
                : '#',
        },
        {
            title: 'View Tasks',
            href: assignedMission?.id
                ? route('teacher.class-progress.show-task', { mission_id: assignedMission.id })
                : '#',
        }
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="View Tasks" />
            <MissionDetailQuestionList questions={assignedMission?.mission?.questions ?? []} />
        </AppLayout>
    );
}
