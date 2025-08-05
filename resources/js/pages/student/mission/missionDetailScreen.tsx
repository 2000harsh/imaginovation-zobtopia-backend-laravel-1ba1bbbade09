import PracticeMissionCard from '@/components/myMissions/practice/practiceMissionCard';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { Head, router } from '@inertiajs/react';
import { Progress } from 'antd';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import dayjs from 'dayjs';

export default function detailScreen({ missionDetails, practiceMissions, assignedBy, success, error, uid }: any) {
    const [sizee, setSizee] = useState(50);
    const [size3, setSize3] = useState([30, 10]);
    const [size2, setSize2] = useState(50);
    useEffect(() => {
        const updateSize = () => {
            if (window.innerWidth < 640) {
                setSizee(12); // Small size for mobile
                setSize2(25);
                setSize3([20, 6]);
            }
            if (window.innerWidth < 767) {
                setSize3([20, 10]);
            }
            else {
                setSizee(50); // Default size
                setSize2(50);
                setSize3([30, 10]);
            }
        };

        updateSize(); // Set initial size
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    const taskTime = missionDetails?.task_time;
    const parts = taskTime.split(':').map(Number); // [HH, MM, SS]
    const hours = parts[0] || 0;
    const minutes = parts[1] || 0;
    const totalMinutes = hours * 60 + minutes;
    
    const totalPracticeMissions = Object.keys(practiceMissions).length;

    const attemptedPracticeMissions = Object.values(practiceMissions).filter((mission: any) => {
        const stats = mission?.group_mission_statestics;
        return stats && stats.length > 0;
    }).length;

    const overallProgressPercent = totalPracticeMissions > 0
    ? Math.round((attemptedPracticeMissions / totalPracticeMissions) * 100)
    : 0;
    
    const isMainMissionAttempted = missionDetails?.group_mission_statestics?.length > 0;
    const isDueDatePassed = dayjs(missionDetails?.due_date).isBefore(dayjs(), 'day');
    const disablePracticeAttempt = isMainMissionAttempted || isDueDatePassed;

    return (
        <AppLayout success={success} error={error} uid={uid}>
            <Head title="Detail Screen" />
            <div className="border-box mb-6 flex flex-col rounded-3xl border-4 bg-white p-6 gap-6">
                <div className="flex flex-wrap gap-6">
                    <div className="">
                        <img src={missionDetails?.image ?? Images.MultiplyingX10} className="block w-115 object-contain" />
                    </div>
                    <div className="flex-1 flex flex-col gap-4 font-teachers">
                        <div className="flex-1 text-light text-base leading-6">
                            <h2 className="font-sans text-2xl text-[#050506] font-semibold mb-3">{missionDetails?.mission_name}</h2>
                            {missionDetails?.mission_description &&
                            <p>{missionDetails?.mission_description}</p>
                            }                            
                        </div>
                        
                        {missionDetails?.group_mission_statestics?.length > 0 ? (
                            (() => {
                                const stat = missionDetails.group_mission_statestics[0];
                                const correctAns = stat.correct_answers ?? 0;
                                const totalAns = stat.total_questions ?? 0;
                                const incorrectAns = totalAns - correctAns;
                                const percentage = totalAns > 0 ? Math.round((correctAns / totalAns) * 100) : 0;

                                return (
                                    <>
                                    <div className="flex flex-col bg-[#11AB400F] w-full border-4 border-[#11AB4017] rounded-[16px] opacity-100 gap-2 p-4">
                                        <div className="flex justify-between">
                                            <span className="text-base font-medium text-[#11AB40] font-teachers">{correctAns} Correct</span>
                                            <span className="text-base font-medium text-neutral font-teachers">{incorrectAns} Incorrect</span>
                                        </div>
                                        <Progress
                                            percent={percentage}
                                            steps={totalAns}
                                            size={[30, 10]}
                                            showInfo={false}
                                            strokeColor="#11AB40"
                                            trailColor="#E3E5E8"
                                            className="w-full"
                                        />
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <div className="flex-1 rounded-[10px] border-4 border-[#9500F00F] bg-[#9500F017] opacity-100 py-3 px-4 text-center">
                                            <h5 className="font-sans font-bold text-base leading-6 text-[#9500F0]">{stat.time_spent}</h5>
                                            <span className="font-sans font-medium text-sm leading-6 text-[#9500F0]">Total Time Spend</span>
                                        </div>
                                        <div className="flex-1 rounded-[10px] border-4 border-[#F17B000F] bg-[#F17B0017] opacity-100 py-3 px-4 text-center">
                                            <h5 className="font-sans font-bold text-base leading-6 text-[#F17B00]">{stat.reward_points}</h5>
                                            <span className="font-sans font-medium text-sm leading-6 text-[#F17B00]">Total Point Earned</span>
                                        </div>
                                    </div>
                                    <Button onClick={() => router.visit(route('student.my-mission.review-mission', missionDetails?.id))}>Review Mission</Button>
                                    </>
                                );
                            })()
                        ) : (
                            <>
                            <div className="flex flex-col bg-[#F9F9FB] w-full border-4 border-[#F0F0F5] rounded-[16px] opacity-100 gap-2 p-4">
                                <div className="flex justify-between">
                                    <span className="text-base font-medium text-neutral font-teachers">Not Attempted Yet</span>
                                </div>
                                <Progress
                                    percent={0}
                                    steps={10}
                                    size={[30, 10]}
                                    showInfo={false}
                                    strokeColor="#11AB40"
                                    trailColor="#E3E5E8"
                                    className="w-full"
                                />
                            </div>
                            <Button onClick={() => router.visit(route('student.my-mission.start-mission', missionDetails?.id))}>Start Mission</Button>
                            </>
                        )}

                        
                    </div>
                </div>
                <div className="border-4 border-[#F9F9FB]"></div>
                <div className="flex flex-wrap gap-4">
                    <div className="grow flex items-center gap-3 rounded-[10px] border-4 border-[#1481DC17] bg-[#1481DC17] opacity-100 py-3 px-4">                        
                        <img src={Images.Studentclendr} className="w-6 h-6 object-contain" />
                        <div className="flex-1">
                            <span className="font-sans font-medium text-sm leading-6 text-[#279CFE]">Due Date</span>
                            <h5 className="font-sans font-bold text-base leading-6 text-[#279CFE]">{dayjs(missionDetails?.due_date).format('DD MMM, YYYY')}</h5>
                        </div>
                    </div>
                    <div className="grow flex items-center gap-3 rounded-[10px] border-4 border-[#1481DC17] bg-[#1481DC17] opacity-100 py-3 px-4">
                        <img src={Images.StudentClockPNG} className="w-6 h-6 object-contain" />
                        <div className="flex-1">
                            <span className="font-sans font-medium text-sm leading-6 text-[#279CFE]">Time</span>
                            <h5 className="font-sans font-bold text-base leading-6 text-[#279CFE]">{totalMinutes} minutes</h5>
                        </div>
                    </div>
                    <div className="grow flex items-center gap-3 rounded-[10px] border-4 border-[#1481DC17] bg-[#1481DC17] opacity-100 py-3 px-4">
                        <img src={Images.Studentreward} className="w-6 h-6 object-contain" />
                        <div className="flex-1">
                            <span className="font-sans font-medium text-sm leading-6 text-[#279CFE]">Rewards</span>
                            <h5 className="font-sans font-bold text-base leading-6 text-[#279CFE]">{missionDetails?.reward_points}</h5>
                        </div>
                    </div>
                    <div className="grow flex items-center gap-3 rounded-[10px] border-4 border-[#1481DC17] bg-[#1481DC17] opacity-100 py-3 px-4">
                        <img src={Images.Studentprofile} className="w-6 h-6 object-contain" /> 
                        <div className="flex-1">
                            <span className="font-sans font-medium text-sm leading-6 text-[#279CFE]">Assigned by</span>
                            <h5 className="font-sans font-bold text-base leading-6 text-[#279CFE]">{assignedBy}</h5>
                        </div>
                    </div>
                </div>
            </div>

            {practiceMissions && practiceMissions.length > 0 && (
            <>
            <div className="border-box mb-6 flex h-26 items-center justify-between rounded-3xl border-4 bg-white p-6">
                <div className="flex flex-1 justify-center text-center">
                    <img src={Images.PracticeMission} className="block w-[236px] object-contain" />
                </div>
                <div className='flex items-center gap-4 border-4 rounded-[100px] p-2'>
                    <span className='font-bold'>Overall Progress</span>
                    <Progress type="circle" percent={overallProgressPercent} size={size2} />
                </div>
            </div>

            <div className='grid lg:grid-cols-2 grid-cols-1 gap-4'>
                {Object.entries(practiceMissions).map(([index, missions]) => {
                    const stateLength = missions?.group_mission_statestics?.length
                    const currentState = missions?.group_mission_statestics?.[stateLength - 1]

                    const correct = currentState?.correct_answers ?? 0;
                    const total = currentState?.total_questions ?? 0;

                    const inCorrect = total - correct
                    const progressPercent = (correct * 100) / total
                    return (
                        <PracticeMissionCard
                            image={missions?.image ?? ''}
                            setLabel={"Set " + (stateLength == 0 ? 1 : (stateLength + 1))}
                            attempt={stateLength >= 1 ? 2 : 1}
                            title={missions?.mission_name ?? ''}
                            correct={correct}
                            incorrect={inCorrect}
                            progressPercent={progressPercent}
                            onReattempt={
                                !disablePracticeAttempt
                                    ? () => router.visit(route('student.my-mission.attempt-mission', missions?.id))
                                    : undefined
                            }
                            onReview={(m) => router.visit(route('student.my-mission.practice.review-mission', missions?.id))}
                        />
                    )
                })}
            </div>
            </>
            )}
            
        </AppLayout>
    );
}
