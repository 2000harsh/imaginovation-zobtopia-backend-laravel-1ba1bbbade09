import { Button } from '@/components/ui/button';
import { Link, usePage } from '@inertiajs/react';
import clsx from 'clsx';
import { useState } from 'react';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

interface MissionPerformanceProps {
    missions: any[];
}

const MissionDifficultyTab = [
    {
        difficulty: 'Easy',
        bgColor: 'bg-[#11AB40]',
        border: 'border-[#6BE08F]'
    },
    {
        difficulty: 'Medium',
        bgColor: 'bg-[#1481DC]',
        border: 'border-[#70BEFF]'
    },
    {
        difficulty: 'Hard',
        bgColor: 'bg-[#F54957]',
        border: 'border-[#FF818B]'
    },
];

export default function MissionPerformanceTabs({ missions }: MissionPerformanceProps) {
    const [activeTab, setActiveTab] = useState('pending');
    const page = usePage();
    const urlSegments = page.url.split('/');
    const group_id = urlSegments[urlSegments.length - 1];

    const Card = ({ mission }: { mission: any }) => {
        const difficultyConfig = MissionDifficultyTab.find(
            (dif) => dif.difficulty === (mission?.difficulty_level?.charAt(0).toUpperCase() + mission?.difficulty_level?.slice(1))
        );

        const humanizeDate = (datetime: string): string => {
            const date = parseISO(datetime); // or new Date(datetime)

            if (isToday(date)) {
                return `Today at ${format(date, 'h:mm a')}`;
            }

            if (isYesterday(date)) {
                return `Yesterday at ${format(date, 'h:mm a')}`;
            }

            return format(date, 'MMMM d, yyyy');
        };
        return (
            <div className="border-gray w-full rounded-[24px] border-2">
                <div className="relative flex h-[235px] items-center justify-center">
                    <img
                        src={mission?.image}
                        alt="Mission"
                        className="h-full w-full rounded-t-[24px] object-cover"
                    />
                    {difficultyConfig && (
                        <div className="absolute top-5 right-5">
                            <span className={clsx(
                                'text-white p-2 px-4 border-2 rounded-3xl',
                                difficultyConfig.bgColor,
                                difficultyConfig.border
                            )}>
                                {difficultyConfig.difficulty}
                            </span>
                        </div>
                    )}
                </div>
                <div className="flex flex-col p-4">
                    <span className="flex items-center justify-between font-teachers font-regular text-[0.875rem] text-[#767D89]">
                        {mission?.world_name ?? 'Unknown World'} 
                        <div className='bg-[#C8E6FF] text-[#1481DC] font-teachers font-medium p-2 rounded-full'>
                            Due: {mission?.due_date ? humanizeDate(mission?.due_date) : null}
                        </div>
                    </span>
                    <span className="text-[1.125rem] font-medium">
                        {mission?.mission_name ?? 'Untitled Mission'}
                    </span>
                    <div className="mt-6 flex items-center justify-between gap-4">
                        <Button variant="secondary" className="w-fit" asChild>
                            <Link
                                href={route('principal.intervention.mission-detail', {
                                    group_id: group_id,
                                    mission_id: mission?.id,
                                })}
                            >
                                More Details
                            </Link>
                        </Button>
                        <Button className="w-fit" asChild>
                            <Link
                                href={route('principal.intervention.mission-performance', {
                                    mission_id: mission?.id,
                                })}
                            >
                                Performance
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="rounded-3xl border-4 bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
                <span className="text-[1.375rem] font-semibold">Mission Performance</span>
                <Button asChild>
                    <Link href={route('principal.intervention.search-mission', { group_id })}>
                        Assign New Mission
                    </Link>
                </Button>
            </div>

            <div>
                <div className="flex border-b border-gray-300">
                    <button
                        className={clsx(
                            'px-4 py-2 text-[1rem] font-teachers',
                            activeTab === 'completed'
                                ? 'border-b-3 border-[#11AB40] text-[#11AB40] font-semibld'
                                : 'text-[#767D89] font-medium'
                        )}
                        onClick={() => setActiveTab('completed')}
                    >
                        Completed
                    </button>
                    <button
                        className={clsx(
                            'px-4 py-2 text-[1rem] font-teachers',
                            activeTab === 'pending'
                                ? 'border-b-3 border-[#11AB40] text-[#11AB40] font-semibold'
                                : 'text-[#767D89] font-medium'
                        )}
                        onClick={() => setActiveTab('pending')}
                    >
                        Pending
                    </button>
                </div>

                <div className="p-4">
                    {(() => {
                        const filteredMissions = missions?.filter((mission) =>
                            activeTab === 'completed'
                                ? mission.status === 'completed'
                                : mission.status !== 'completed'
                        );

                        return filteredMissions && filteredMissions.length > 0 ? (
                            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12">
                                {filteredMissions.map((mission) => (
                                    <Card key={mission?.id} mission={mission} />
                                ))}
                            </div>
                        ) : (
                            <div className="py-10 text-center text-lg text-gray-500">
                                {activeTab === 'completed'
                                    ? 'No completed missions available for this group.'
                                    : 'No pending missions available for this group.'}
                            </div>
                        );
                    })()}
                </div>
            </div>
        </div>
    );
}
