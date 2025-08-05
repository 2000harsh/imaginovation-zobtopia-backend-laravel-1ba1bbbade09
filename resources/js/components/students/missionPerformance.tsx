import { Button } from '@/components/ui/button';
import Images from '@/themes';
import { Progress } from 'antd';
import clsx from 'clsx';
import { Link } from '@inertiajs/react';

const MissionDifficultyTab = [
    {
        difficulty: 'Easy',
        bgColor: 'bg-[#11AB40]',
        border: 'border-[#6BE08F]',
    },
    {
        difficulty: 'Medium',
        bgColor: 'bg-[#1481DC]',
        border: 'border-[#70BEFF]',
    },
    {
        difficulty: 'Hard',
        bgColor: 'bg-[#F54957]',
        border: 'border-[#FF818B]',
    },
];

const MissionPerformance = ({ student, activeTab }) => {
    const completedIds = student?.completed_group_mission_ids
        ?.split(',')
        .map((id) => parseInt(id))
        .filter(Boolean);

    const groupMissions = student?.group_missions ?? [];

    const filteredMissions =
        activeTab === 'completed'
            ? groupMissions?.filter((mission) => completedIds?.includes(mission.id))
            : groupMissions?.filter((mission) => !completedIds?.includes(mission.id));

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMissions.length === 0 ? (
                <span className="text-gray-500">No missions found</span>
            ) : (
                filteredMissions?.map((mission, idx) => {
                    const currentDifficulty = mission?.difficulty || 'Easy';
                    const statistics = mission?.group_mission_statestics?.[0] ?? {};
                    const correct = statistics?.correct_answers ?? 0;
                    const total = statistics?.total_questions ?? 0;
                    const incorrect = total - correct;
                    const percentage = Math.floor(statistics?.percentage ?? 0)

                    return (
                        <div key={idx} className="border-gray w-full rounded-[24px] border-2">
                            <div className="relative flex h-[235px] items-center justify-center">
                                <img
                                    src={mission?.image ?? Images.Multiply10}
                                    className="h-full w-full rounded-t-[24px] object-cover"
                                    alt="mission"
                                />
                                {MissionDifficultyTab.filter((dif) => dif.difficulty === currentDifficulty).map((dif, index) => (
                                    <div key={index} className="absolute top-5 right-5">
                                        <span
                                            className={clsx(
                                                'rounded-3xl border-2 p-2 px-4 text-white',
                                                dif.bgColor,
                                                dif.border
                                            )}
                                        >
                                            {dif.difficulty}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col p-4">
                                <span className="text-[0.875rem] font-teachers font-regular text-[#767D89]">{mission?.world_name ?? 'Mission Topic'}</span>
                                <span className="text-[1.125rem] font-medium">{mission?.mission_name ?? 'Untitled Mission'}</span>
                                <div className="mt-2 flex flex-col gap-2 p-2">
                                    {mission?.group_mission_statestics?.length > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-[0.75rem] font-teachers font-medium text-[#11AB40]">{correct} Correct</span>
                                            <span className="text-[0.75rem] font-teachers font-medium text-[#767D89]">{incorrect} Incorrect</span>
                                        </div>
                                    )}
                                    <div className="flex justify-center">
                                        {mission?.group_mission_statestics?.length > 0 && (
                                            <div className="flex justify-center">
                                                <Progress
                                                    percent={Math.floor(percentage ?? 0)}
                                                    steps={mission.group_mission_statestics[0].total_questions ?? 0}
                                                    size={[25, 10]}
                                                    strokeColor="#11AB40"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="mt-6 flex items-center justify-between gap-4">
                                    <Button variant={'secondary'}>
                                        <Link
                                            href={route('principal.intervention.mission-detail', {
                                                group_id: student.group_id,
                                                mission_id: mission.id,
                                            })}
                                            className="w-full block"
                                        >
                                            More Details
                                        </Link>
                                    </Button>
                                    {mission?.group_mission_statestics?.length > 0 && (
                                        <Button>
                                            <Link
                                                href={route('principal.intervention.review-mission', {
                                                    student_id: student.student_id,
                                                    mission_id: mission.id,
                                                })}
                                                className="w-full block"
                                            >
                                                Review Mission
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default MissionPerformance;
