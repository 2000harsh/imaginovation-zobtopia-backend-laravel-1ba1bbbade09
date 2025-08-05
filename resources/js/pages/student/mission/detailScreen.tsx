import PracticeMissionCard from '@/components/myMissions/practice/practiceMissionCard';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { Head, router } from '@inertiajs/react';
import { Progress } from 'antd';
import { useEffect, useState } from 'react';


export default function detailScreen({ practiceMissions, success, error, uid }: any) {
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

    const totalPracticeMissions = Object.keys(practiceMissions).length;

    const attemptedPracticeMissions = Object.values(practiceMissions).filter((mission: any) => {
        const stats = mission?.group_mission_statestics;
        return stats && stats.length > 0;
    }).length;
    const overallProgressPercent = totalPracticeMissions > 0
    ? Math.round((attemptedPracticeMissions / totalPracticeMissions) * 100)
    : 0;


    return (
        <AppLayout success={success} error={error} uid={uid}>
            <Head title="Detail Screen" />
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

                    const currentAttempt = missions?.group_mission_histories[(missions?.group_mission_histories?.length -1)]?.number_attempts

                    const completedQuestions = missions?.group_mission_histories?.filter(item => item.number_attempts === currentAttempt).length;

                    const totalQuestions = missions?.group_mission_questions?.filter(item => item.number_attempts === currentAttempt).length;

                    const inCorrect = total - correct
                    const progressPercent = (completedQuestions * 100) / totalQuestions

                    return (
                        <PracticeMissionCard
                            image={missions?.image ?? ''}
                            setLabel={"Set " + (stateLength == 0 ? 1 : (stateLength + 1))}
                            attempt={stateLength >= 1 ? 2 : 1}
                            title={missions?.mission_name ?? ''}
                            correct={correct}
                            incorrect={inCorrect}
                            total={total}
                            progressPercent={progressPercent}
                            onReattempt={(m) => router.visit(route('student.my-mission.attempt-mission', missions.id))}
                            onReview={(m) => router.visit(route('student.my-mission.practice.review-mission', missions.id))}
                        />
                    )
                })}
            </div>
        </AppLayout>
    );
}
