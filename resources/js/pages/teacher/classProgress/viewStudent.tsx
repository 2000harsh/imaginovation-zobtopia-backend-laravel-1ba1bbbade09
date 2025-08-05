import MissionPerformance from '@/components/classProgress/missionPerformance';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Progress } from 'antd';
import clsx from 'clsx';

const breadcrumbs: BreadcrumbItem[] = [{ title: '', href: '/dashboard' }];

export default function Dashboard({ student, missionDetails, stages }: any) {
    console.log('missionDetails', missionDetails);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <form className="space-y-6">
                <div className="border mb-6 flex md:flex-row flex-col w-full items-center gap-[1rem] rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                    <div className="bg-[#FFD196] border border-1 border-b-3 border-r-3 border-[#FFB572] flex w-[23rem] h-[21.25rem] rounded-[24px] items-center justify-center p-4">
                        <img src={Images.avatar} className="w-[15rem] h-[18rem]" />
                    </div>
                    <div className="flex w-full flex-col">
                        <div className="flex w-full items-center justify-between">
                            <span className="text-2xl leading-8 font-semibold text-black">
                                {student?.student_first_name ?? ''} {student?.student_last_name ?? ''}
                            </span>
                            {missionDetails?.average_score > 0 && (
                                <span
                                    className={clsx('rounded-full border-1 border-r-3 border-b-3 px-5 py-2.5', {
                                        'border-[#28CE5B] bg-[#C4FFC4] font-bold text-[0.75rem] font-teachers text-[#11AB40] uppercase': missionDetails.performance === 'Excelling',
                                        'border-[#F17B00] bg-[#FFE3BE] font-bold text-[0.75rem] font-teachers text-[#F17B00] uppercase': missionDetails.performance === 'Average',
                                        'border-[#FE4B4B] bg-[#FFBEBE] font-bold text-[0.75rem] font-teachers text-[#F10000] uppercase': missionDetails.performance === 'Struggling',
                                    })}
                                >
                                    {missionDetails?.performance}
                                </span>
                            )}
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[1rem] font-teachers leading-7 font-medium text-black">{student?.grade?.grade_name ?? '-'}</span>
                                <span className="text-[0.875rem] font-medium font-teachers leading-6">Current Grade</span>
                            </div>
                            {/* <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">
                                    A
                                </span>
                                <span className="text-[14px] leading-6">Class</span>
                            </div> */}
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[1rem] font-teachers leading-7 font-medium text-black">{missionDetails?.missions_completed}</span>
                                <span className="text-[0.875rem] font-medium font-teachers leading-6">Mission Done</span>
                            </div>
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[1rem] font-teachers leading-7 font-medium text-black">{student?.id ?? '-'}</span>
                                <span className="text-[0.875rem] font-medium font-teachers leading-6">Uniq Id</span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                {/* <span className="text-[1rem] font-teachers leading-7 font-medium text-black">{student?.decrypted_password ?? '-'}</span> */}
                                <span className="text-[0.875rem] font-medium font-teachers leading-6">Password</span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[1rem] font-teachers leading-7 font-medium text-black">{student?.student_id ?? '-'}</span>
                                <span className="text-[0.875rem] font-medium font-teachers leading-6">Student ID No.</span>
                            </div>
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-1">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="mb-4 flex justify-center font-teachers font-semibold text-[1rem] text-[#666666]">Average Score</span>
                                <div className="relative flex w-full items-center justify-between gap-4">
                                    <span className='text-black'>0%</span>
                                    <div className="relative w-full">
                                        <Progress
                                            percent={missionDetails?.average_score ?? 0}
                                            showInfo={false}
                                            strokeColor="black"
                                            trailColor="white"
                                            strokeWidth={8}
                                            className="!rounded-full"
                                        />
                                        <div
                                            className={clsx(
                                                'absolute top-1/2 -translate-y-1/2 rounded-full bg-black px-4 py-1 text-xs font-semibold whitespace-nowrap text-white transition-all',
                                                missionDetails?.average_score == 0 ? 'left-[15px] -translate-x-0' : 'left-[15px] -translate-x-1/2',
                                            )}
                                            style={missionDetails?.average_score !== 0 ? { left: `${missionDetails?.average_score}%` } : {}}
                                        >
                                            {missionDetails?.average_score ?? 0}%
                                        </div>
                                    </div>
                                    <span className='text-black'>100%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <MissionPerformance stages={stages} />
        </AppLayout>
    );
}
