import { Button } from '@/components/ui/button';
import Images from '@/themes';
import Modal from '@/components/modal';
import MissionForm from './missionForm';
import ToggleSwitch from '@/components/toogle-switch';
import { useState } from 'react';
import { Link, router } from '@inertiajs/react';

interface MissionCardProps {
    mission: any;
    grades?: any;
    stageId: number;
    onChange?: () => void;
}
const MissionCard: React.FC<MissionCardProps> = ({
    mission, grades, stageId, onChange
}) => {

    const [showConfirmAddMission, setShowConfirmAddMission] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [selectedMission, setSelectedMission] = useState<any>(null);

    const toggleMissionStatus = (id: number, newStatus: boolean) => {
        setSelectedMission({ id, newStatus });
        setShowConfirm(true);
    };

    const toggleMissionArchive = (id: number, newStatus: boolean) => {
        setSelectedMission({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const renderAddMissionModel = () => (
        <Modal
            isOpen={showConfirmAddMission}
            onClose={() => setShowConfirmAddMission(false)}
            title="Update New Mission"
            type="form"
            children={
                <MissionForm
                    grades={grades}
                    stageId={stageId ?? 0}
                    mission={mission}
                    onSuccess={() => {
                        setShowConfirmAddMission(false);
                        onChange?.();
                    }}
                />
            }
            actions={
                <>
                    <Button
                        variant="secondary"
                        className="px-16"
                        onClick={() => setShowConfirmAddMission(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        className="px-16"
                        form="mission-form"
                    >
                        Update
                    </Button>
                </>
            }
        />
    );

    return (
        <div className="p-2lg:px-8 px-0 mb-4">
            {renderAddMissionModel()}
            <div className="flex lg:flex-row flex-col justify-between rounded-xl border p-4">
                <div className="w-full flex items-center gap-4">
                    <img className='w-25 h-auto rounded-lg' src={mission?.image ?? Images.multipleQuestionImage} alt="Mission" />
                    <div className="flex-col flex-1">
                        <span className="text-[1.375rem] font-bold text-black font-medium">{mission?.mission_name ?? ''}</span>
                        <div className="flex gap-2">
                            <span className="text-sm font-normal text-gray">Grade - {mission?.grade?.grade_name ?? ''}</span>
                            <span className="text-sm font-normal text-gray">•</span>
                            <span className="text-sm font-normal text-gray">{mission?.difficulty_level ? mission?.difficulty_level?.charAt(0).toUpperCase() + mission?.difficulty_level.slice(1) : 'Easy'}</span>

                            {mission?.is_champion == 1 && (
                                <>
                                    <span className="text-sm font-normal text-gray">•</span>
                                    <span className="text-sm font-normal text-gray">Champion Mission</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex items-center md:gap-4 gap-1">
                    <ToggleSwitch
                        enabled={mission?.is_active}
                        onChange={(value) => toggleMissionStatus(mission.id, value)}
                    />
                    <Button variant="secondary" onClick={() => setShowConfirmAddMission(true)}>Edit</Button>
                    <Button
                        className="text-[14px]"
                        onClick={() => router.visit(route('admin.mission.view-mission', { id: mission.id }))}
                    >
                        View Mission
                    </Button>
                    {/* <ToggleSwitch
                        enabled={mission?.is_archived}
                        onChange={(value) => toggleMissionArchive(mission.id, value)}
                    /> */}
                </div>
            </div>
            {/* Confirmation Modal for Status Change */}
            {showConfirm && selectedMission && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title={`Are you sure you want to ${selectedMission.newStatus ? 'active' : 'inactive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirm(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.mission.change-mission-status', { id: selectedMission.id }), {
                                        is_active: selectedMission.newStatus,
                                    });
                                    setShowConfirm(false);
                                    onChange?.();
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}

            {showConfirmArchive && selectedMission && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedMission.newStatus ? 'archive' : 'unarchive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirmArchive(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.mission.change-mission-archive', { id: selectedMission.id }), {
                                        is_archived: selectedMission.newStatus,
                                    });
                                    setShowConfirmArchive(false);
                                    onChange?.();
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}
        </div>
    );
};

export default MissionCard;
