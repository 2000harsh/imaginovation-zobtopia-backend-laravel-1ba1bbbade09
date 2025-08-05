import MissionPerformance from '@/components/students/missionPerformance';
import { Button } from '@/components/ui/button';
import ViewField from '@/components/ui/view-field';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Progress } from 'antd';
import clsx from 'clsx';
import { useState, useRef } from 'react';

export default function View({ student, success, error, uid }: { student?: any; success?: any; error?: any; uid?: any }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Students',
            href: '/principal/student',
        },
        {
            title: 'Student Detail',
            href: '/principal/student/' + student?.id,
        },
    ];
    const [activeTab, setActiveTab] = useState<'completed' | 'pending'>('completed');
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Student Detail" />
            <div>
                <form className="space-y-6">
                    <div className="border mb-6 flex w-full items-center gap-4 rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="w-[13rem] h-[15rem] bg-[#FFD196] flex justify-center items-center border border-1 border-b-3 border-r-3 border-[#FFB572] rounded-[24px]">
                            <img src={Images.avatar} className="w-[9.5rem] h-[11.5rem] rounded-[24px]" />
                        </div>
                        <div className="flex w-full flex-col">
                            <div className="flex w-full items-center justify-between">
                                <span className="text-[1.5rem] leading-8 font-semibold text-black">
                                    {student?.student_first_name} {student?.student_last_name}
                                </span>
                                {/* <Button variant="principal">EXCELLING</Button> */}
                                <span
                                                                    className={clsx('rounded-full border-1 border-r-3 border-b-3 px-5 py-2.5', {
                                                                        'border-[#28CE5B] bg-[#C4FFC4] font-bold text-[0.75rem] font-teachers text-[#11AB40] uppercase': student.performance === 'Excelling',
                                                                        'border-[#FE984B] bg-[#FFE3BE] font-bold text-[0.75rem] font-teachers text-[#F17B00] uppercase': student.performance === 'Average',
                                                                        'border-[#FE4B4B] bg-[#FFBEBE] font-bold text-[0.75rem] font-teachers text-[#F10000] uppercase': student.performance === 'Struggling',
                                                                    })}
                                                                >
                                                                    {/* {student?.performance} */}
                                                                    Excelling
                                                                </span>
                            </div>
                            <div className="mt-4 grid gap-4 md:grid-cols-3">
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="font-teachers text-[1rem] leading-7 font-medium text-black">{student?.grade_name ?? ''}</span>
                                    <span className="font-teachers text-[0.875rem] font-medium leading-6">Current Grade</span>
                                </div>
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="font-teachers text-[1rem] leading-7 font-medium text-black">
                                        {student?.student_first_name} {student.student_last_name}
                                    </span>
                                    <span className="font-teachers text-[0.875rem] font-medium leading-6">Student Name</span>
                                </div>
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="font-teachers text-[1rem] leading-7 font-medium text-black">{student?.missions_completed ?? 0}</span>
                                    <span className="font-teachers text-[0.875rem] font-medium leading-6">Mission Completed</span>
                                </div>
                            </div>
                            <div className="mt-4 grid gap-4 md:grid-cols-1">
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="mb-4 flex justify-center font-teachers text-[0.875rem] font-semibold text-[#666666]">Average Score</span>
                                    <div className="relative flex w-full justify-between gap-4">
                                        <span className='text-black'>0%</span>
                                        <Progress
                                            percent={student?.average_score}
                                            showInfo={false}
                                            strokeColor="black"
                                            trailColor="white"
                                            strokeWidth={8}
                                            className="rounded-full"
                                        />
                                        <div
                                            className={clsx(
                                                'absolute top-[0px] rounded-full bg-black px-3 py-1 text-xs font-semibold text-white',
                                                student?.average_score === 0 ? 'left-[15px] -translate-x-0' : '-translate-x-1/2',
                                            )}
                                            style={student?.average_score !== 0 ? { left: `${student?.average_score}%` } : {}}
                                        >
                                            {student?.average_score}%
                                        </div>
                                        <span className='text-black'>{100}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="border-box col-span-1 flex w-full gap-2 rounded-3xl border-4 bg-white p-6">
                    <div className="flex w-full flex-col gap-4">
                        <span className="font-teachers mb-4 text-[1.125rem] font-semibold">Login Details</span>
                        <ViewField label="Email Address" value={student?.login_email} />
                        <ViewField label="Password" value={student?.decrypted_password} />
                    </div>
                </div>
                <div className="border-box col-span-2 flex w-full gap-2 rounded-3xl border-4 bg-white p-6">
                    <div className="flex w-1/2 flex-col gap-4">
                        <span className="font-teachers mb-4 text-[1.125rem] font-semibold">Contact Details</span>
                        <ViewField label="First Name" value={student?.parent_first_name} />
                        <ViewField label="Email Address" value={student?.parent_email} />
                    </div>
                    <div className="flex w-1/2 flex-col gap-4">
                        <span className="font-teachers mb-4 text-[1.125rem] font-semibold">Contact Details</span>
                        <ViewField label="Last Name" value={student?.parent_last_name} />
                        <ViewField label="Phone Number" value={student?.parent_phone_number} />
                    </div>
                </div>
            </div>

            <div className="mt-6 rounded-3xl border-4 bg-white p-4">
                <span className="text-[1.375rem] font-semibold">Mission Performance</span>
                <div className="my-4 flex border-b border-gray-300">
                    <button
                        className={`px-4 py-2 text-sm font-medium ${activeTab === 'completed' ? 'border-b-3 border-[#11AB40] text-[#11AB40]' : 'text-gray-500'}`}
                        onClick={() => setActiveTab('completed')}
                    >
                        Completed
                    </button>
                    <button
                        className={`px-4 py-2 text-sm font-medium ${activeTab === 'pending' ? 'border-b-3 border-[#11AB40] text-[#11AB40]' : 'text-gray-500'}`}
                        onClick={() => setActiveTab('pending')}
                    >
                        Pending
                    </button>
                </div>
                <div className="p-4">
                    <MissionPerformance student={student} activeTab={activeTab as 'completed' | 'pending'} />
                </div>
            </div>
        </AppLayout>
    );
}
