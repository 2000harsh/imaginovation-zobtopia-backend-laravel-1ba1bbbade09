import MissionCard, { Mission } from './missonCard';

interface MissionGridProps {
    missions: Mission[];
    status: 'pending' | 'completed';
    onPractice?: (m: Mission) => void;
    onStart?: (m: Mission) => void;
    onReview?: (m: Mission) => void;
    onDetail?: (m: Mission) => void;
}

export default function MissionGrid({
    missions,
    status,
    onPractice,
    onStart,
    onReview,
    onDetail,
}: MissionGridProps) {
    return (
        <div className="grid gap-12 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {missions.map((mission) => (
                <MissionCard
                    key={mission.id}
                    mission={{ ...mission, status }}
                    onPractice={onPractice}
                    onStart={onStart}
                    onReview={onReview}
                    onDetail={onDetail}
                />
            ))}
        </div>
    );
}
