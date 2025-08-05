import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Images from '@/themes';
import { Checkbox } from '@/components/ui/checkbox';
import MissionPreview from '@/components/assignMission/missionPreview';
import { Link } from '@inertiajs/react';
import clsx from 'clsx';

interface MissionCardProps {
    title: string;
    missionCount: number;
    difficulty: string;
    missions: any[];
    standard: string;
    selectedMissionIds: number[];
    setSelectedMissionIds: React.Dispatch<React.SetStateAction<number[]>>;
    onAssignAll: (missionIds: number[]) => void;
    onAssignSingle: (missionId: number) => void;
}

export default function MissionCard({ title, missionCount, difficulty, missions, standard, onAssignAll, onAssignSingle, selectedMissionIds, setSelectedMissionIds }: MissionCardProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [openMissionId, setOpenMissionId] = useState<number | null>(null);

    const diffClass = {
        easy: 'text-[#11AB40]', // green
        medium: 'text-[#1481DC]', // blue
        hard: 'text-[#F54957]', // red
    }[String(difficulty).toLowerCase()] ?? 'text-[#464B53]'; // fallback


    return (
        <div className="my-4 rounded-xl border">
            <div className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-6 py-4">
                <div className="flex flex-col">
                    <span className="text-[1.375rem] font-medium">{title}</span>
                    <div className="flex gap-2">
                        <span className="font-teachers text-[1rem] font-medium text-[#767D89]">{missionCount} {missionCount > 1 ? 'missions' : 'mission'}</span>
                        <span className="mt-[-1rem] text-[2.25rem] font-teachers font-medium text-[#767D89]">&middot;</span>
                        <span className={clsx('font-teachers text-[1rem] font-medium text-[#767D89]', diffClass)}>
                            {difficulty}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="primaryOutline" onClick={() => setIsOpen(!isOpen)}>
                        <div className="flex gap-4">
                            Preview
                            <img
                                src={Images.ArrowDownFilled}
                                className={isOpen ? 'rotate-180' : ''}
                            />
                        </div>
                    </Button>
                    {/* <Button
                        variant="primary"
                        onClick={() => {
                            const missionIds = missions.map(m => m.id);
                            const newlySelected = missionIds.filter(id => !selectedMissionIds.includes(id));
                            const newSelection = [...selectedMissionIds, ...newlySelected];

                            if (newlySelected.length > 0) {
                                setSelectedMissionIds(newSelection);
                            }

                            onAssignAll(newSelection); // pass updated array directly
                        }}
                    >
                        Assign All
                    </Button> */}
                </div>
            </div>

            {isOpen && (
                <div className="p-2 lg:px-8 px-2">
                    {missions.map((mission: any) => (
                        <div key={mission.id} className="my-4 rounded-xl border">
                            <div className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <Checkbox
                                        className="border-black"
                                        checked={selectedMissionIds.includes(mission.id)}
                                        onCheckedChange={(checked: boolean) => {
                                            if (checked) {
                                                setSelectedMissionIds([...selectedMissionIds, mission.id]);
                                            } else {
                                                setSelectedMissionIds(selectedMissionIds.filter((id) => id !== mission.id));
                                            }
                                        }}
                                    />
                                    <div className="flex flex-col">
                                        <div className="flex gap-2">
                                            <span className="text-[14px] font-normal text-[#11AB40]">{mission?.difficulty_level ? mission?.difficulty_level.charAt(0).toUpperCase() + mission?.difficulty_level.slice(1) : 'Easy'}</span>
                                            <span className="mt-[-1rem] text-[36px] font-normal text-[#464B53]">&middot;</span>
                                            <span className="text-[14px] font-normal text-[#F17B00]">{standard ?? 'NA'}</span>
                                            {mission?.is_champion  === 1 && (
                                                <>
                                                    <span className="mt-[-1rem] text-[36px] font-normal text-[#464B53]">&middot;</span>
                                                    <span className="text-[14px] font-normal text-[#F17B00]">Champion</span>
                                                </>
                                            )}
                                        </div>
                                        <span className="text-[18px] mt-[-1rem]">{mission.mission_name ?? ''}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Button
                                        variant="primaryOutline"
                                        onClick={() =>
                                            setOpenMissionId(
                                                openMissionId === mission.id ? null : mission.id
                                            )
                                        }
                                    >
                                        <div className="flex gap-4">
                                            Preview
                                            <img
                                                src={Images.ArrowDownFilled}
                                                className={openMissionId === mission.id ? 'rotate-180' : ''}
                                            />
                                        </div>
                                    </Button>
                                    {/* <Button
                                        variant="primary"
                                        onClick={() => {
                                            const alreadySelected = selectedMissionIds.includes(mission.id);
                                            const newSelection = alreadySelected
                                                ? selectedMissionIds
                                                : [...selectedMissionIds, mission.id];

                                            if (!alreadySelected) {
                                                setSelectedMissionIds(newSelection);
                                            }

                                            onAssignSingle(newSelection); // pass updated array directly
                                        }}
                                    >
                                        Assign
                                    </Button> */}
                                </div>
                            </div>

                            {openMissionId === mission.id && (
                                mission?.questions?.length > 0 ? (
                                    <MissionPreview questions={mission?.questions} />
                                ) : (
                                    <div className="px-8 py-4 text-center text-[#767D89] text-sm font-medium">
                                        No questions available for this mission.
                                    </div>
                                )
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
