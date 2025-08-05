import { Button } from '@/components/ui/button';
import { Progress } from 'antd';
import clsx from 'clsx';
import dayjs from 'dayjs';

export interface Mission {
    id: number;
    image: string;
    world_name: string;
    mission_name: string;
    status: 'pending' | 'completed';
    group_mission_statestics: [];
    due_date: string;
}

interface MissionCardProps {
    mission: Mission;
    onPractice?: (m: Mission) => void;
    onStart?: (m: Mission) => void;
    onReview?: (m: Mission) => void;
    onDetail?: (m: Mission) => void;
}

export default function MissionCard({ mission, onPractice, onStart, onReview, onDetail }: MissionCardProps) {
    const { image, world_name, mission_name, status } = mission;

    const total = mission?.group_mission_statestics[0]?.total_questions ?? 0;

    const correct = mission?.group_mission_statestics[0]?.correct_answers ?? 0;
    const inCorrect = total - correct;

    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const dueDate = mission?.due_date ? new Date(mission.due_date) : null;
    // const isPastDue = dueDate ? dueDate < new Date() : false;
    const isPastDue = dueDate
        ? dayjs(dueDate).isBefore(dayjs(), 'day')
        : false;

    const getStrokeColor = (percent: number) => {
        if (percent < 40) return '#F17B00';
        if (percent <= 80) return '#9500F0';
        return '#11AB40';
    };

    const getTextColorClass = (percent: number) => {
        if (percent < 40) return 'text-orange-500';
        if (percent <= 80) return 'text-purple-600';
        return 'text-green-600';
    };

    return (
        <div className="w-full rounded-[24px] border-4 border-white bg-white">
            <div className="flex items-center justify-center p-1">
                {onDetail ? (
                    <a onClick={() => onDetail(mission)} className="cursor-pointer">
                        <img src={image} className="block h-[225px] w-[340px] object-contain" loading="lazy" />
                    </a>
                ) : (
                    <img src={image} className="block h-[225px] w-[340px] object-contain" loading="lazy" />
                )}
            </div>

            <div className="flex flex-col p-4">
                <span className="text-[0.875rem] text-[#767D89] font-teachers font-regular">{world_name}</span>
                <span className="text-[1.125rem] text-[#050506] font-medium">{mission_name}</span>

                {status === 'pending' ? (
                    <div className="mt-6 flex items-center justify-between gap-2">
                        <Button variant="secondary" className="px-10" onClick={() => onPractice?.(mission)}>
                            Practice
                        </Button>
                        <Button onClick={() => onStart?.(mission)} disabled={isPastDue}>
                            Start Mission
                        </Button>
                    </div>
                ) : (
                    <div className="mt-2 flex flex-col gap-2 p-2">
                        <div className="flex justify-between">
                            <span className={clsx('text-[0.875rem] font-medium font-teachers', getTextColorClass(percentage))}>{correct} Correct</span>
                            <span className="text-[0.875rem] font-medium font-teachers text-[#767D89]">{inCorrect} Incorrect</span>
                        </div>

                        <div className="flex justify-start">
                            <Progress percent={percentage} steps={total} size={[25, 10]} strokeColor={getStrokeColor(percentage)} showInfo={false} />
                        </div>

                        <Button className="mt-4 w-full" onClick={() => onReview?.(mission)}>
                            Review Result
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
