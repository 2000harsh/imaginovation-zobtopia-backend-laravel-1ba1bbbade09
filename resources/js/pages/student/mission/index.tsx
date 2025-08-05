import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';

import TabGroup from '@/components/myMissions/tabGroup';
import MissionGrid from '@/components/myMissions/missionGrid';
import { Mission } from '@/components/myMissions/missonCard';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'My Missions', href: '/myMission' }
];

export default function MyMission({
    groupMissions,
    classMissions,
    success,
    error,
    uid

}: {
    groupMissions: Mission[];
    classMissions: Mission[];
    success: any;
    error: any;
    uid: any;
}) {
    // Demo stub — adapt to real back-end data shape
    const pendingMissions = classMissions.filter((m) => m?.group_mission_statestics.length == 0);
    const completedMissions = classMissions.filter((m) => m?.group_mission_statestics.length > 0);

    const [activeTab, setActiveTab] = useState<'pending' | 'completed'>(pendingMissions.length > 0 ? 'pending' : 'completed');

    const groupedByGroupId = groupMissions.reduce((acc: Record<number, Mission[]>, mission) => {
        if (!acc[mission?.group_id]) {
            acc[mission?.group_id] = [];
        }
        acc[mission?.group_id].push(mission);
        return acc;
    }, {});
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="My Mission" />

            {classMissions && classMissions.length > 0 && (
                <>
                    <div className="border-box mb-6 flex h-26 items-center justify-between rounded-3xl border-4 bg-white">
                        <div className="relative flex flex-1 justify-center">
                            <img src={Images.headerclassmissions} className=" w-[14rem] h-[2.5rem]" />
                            <img src={Images.HeaderStar} className="absolute bottom-12 -left-[15px]" />
                        </div>
                    </div>

                    <TabGroup value={activeTab} onChange={setActiveTab} />

                    <MissionGrid
                        missions={activeTab === 'pending' ? pendingMissions : completedMissions}
                        status={activeTab}
                        onStart={(m) => router.visit(route('student.my-mission.start-mission', m.id))}
                        onPractice={(m) => router.visit(route('student.my-mission.practice-mission', m.id))}
                        onReview={(m) => router.visit(route('student.my-mission.review-mission', m.id))}
                        onDetail={(m) => router.visit(route('student.my-mission.mission.detail', m.id))}
                    />
                </>
            )}
            {/* ----------- Group Mission Section ------------ */}
            {Object.entries(groupedByGroupId)
                .filter(([, missions]) => missions.length > 0)
                .map(([groupId, missions]) => {

                    const pendingGroupMissions = missions.filter((m) => m?.group_mission_statestics?.length == 0);
                    const completedGroupMissions = missions.filter((m) => m?.group_mission_statestics?.length > 0);

                    const [groupTab, setGroupTab] = useState<'pending' | 'completed'>(pendingGroupMissions.length > 0 ? 'pending' : 'completed');
                    return (
                        <div key={groupId} className="mb-12">
                            {/* Group Header */}
                            <div className="border-box mb-6 mt-12 flex h-26 items-center rounded-3xl border-4 bg-white">
                                <div className="relative flex flex-1 py-4">
                                    <span className="pl-6 text-[22px] font-bold">
                                        {missions[0]?.group?.group_name}
                                    </span>
                                    <img src={Images.HeaderStar} className="absolute bottom-12 -left-[15px]" />
                                </div>
                            </div>

                            {/* Tabs */}
                            <TabGroup value={groupTab} onChange={setGroupTab} />

                            {/* Missions */}
                            <MissionGrid
                                missions={groupTab == 'pending' ? pendingGroupMissions : completedGroupMissions}
                                status={groupTab}
                                onStart={(m) => router.visit(route('student.my-mission.start-mission', m.id))}
                                onPractice={(m) => router.visit(route('student.my-mission.practice-mission', m.id))}
                                onReview={(m) => router.visit(route('student.my-mission.review-mission', m.id))}
                                onDetail={(m) => router.visit(route('student.my-mission.mission.detail', m.id))}
                            />
                        </div>
                    );
                })}
        </AppLayout>
    );
}
