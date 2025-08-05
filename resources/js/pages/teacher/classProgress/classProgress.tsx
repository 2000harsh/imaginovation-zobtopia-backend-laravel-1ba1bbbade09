import ProgressClass from '@/components/classProgress/classProgress';
import MissionProgress from '@/components/classProgress/missionProgress';
import TableHeader from '@/components/classProgress/tableHeader';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import clsx from 'clsx';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Class Progress', href: route('teacher.class-progress.index') }];


export default function ClassProgress({ grades, success, error, uid }: any) {
    const [activeTab, setActiveTab] = useState(0);
    const tabContent = [<ProgressClass grades={grades} key="chart" />, <MissionProgress key="table" />];

    const tabs = [
        { name: 'Class Progress', route: 'teacher.class-progress.index' },
        { name: 'Mission Progress', route: 'teacher.class-progress.misison-progress' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Class Progress" />

            <div className="rounded-3xl border border-4 bg-white p-4">
                {/* Tab headers */}
                <div className="overflow-x-auto border-b border-gray-200">
                    <div className="flex min-w-max sm:justify-start">
                        {tabs.map((tab, index) => (
                            <button
                                key={tab.name}
                                onClick={() => {
                                    router.visit(route(tab.route));
                                }}
                                className={clsx(
                                    'relative px-3 py-2 text-sm font-teachers font-medium whitespace-nowrap text-[#767D89] text-[1rem] transition-all sm:px-4 sm:text-base',
                                    activeTab === index && 'font-semibold font-teachers text-[#F17B00]',
                                )}
                            >
                                {tab.name}
                                {activeTab === index && (
                                    <div className="absolute bottom-0 left-1/2 h-1 w-full -translate-x-1/2 rounded-full bg-orange-600" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab content */}
                <div className="mt-4 text-gray-700">{tabContent[activeTab]}</div>
            </div>

            <div className="my-6 rounded-3xl border border-4 bg-white">
                <TableHeader grades={grades}/>
            </div>
        </AppLayout>
    );
}
