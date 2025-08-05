import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import Images from '@/themes';
import { useEffect, useState } from 'react';
import StageForm from './stageForm';
import { router } from '@inertiajs/react';
import axios from 'axios';
import MissionCard from '@/pages/admin/mission/missionCard';
import MissionForm from './missionForm';
import ToggleSwitch from '@/components/toogle-switch';

interface Stages {
    worldId: number | null;
    stage: any;
    grades?: any;
    standards?: [];
}

export default function StageList({ worldId, stage, grades, standards }: Stages) {
    const [isOpen, setIsOpen] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showConfirmAddMission, setShowConfirmAddMission] = useState(false);
    const [missions, setMissions] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [selectedStage, setSelectedStage] = useState<any>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);

    const toggleStageArchive = (id: number, newStatus: boolean) => {
        setSelectedStage({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const fetchMissions = () => {
        if (!stage?.id) return;
        setLoading(true);
        axios
            .get(route('admin.mission.mission-by-stage', { stage_id: stage.id }))
            .then((res) => {
                setMissions(res?.data?.missions || []);
            })
            .catch((err) => {
                console.error('Failed to fetch missions', err);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (isOpen) {
            fetchMissions();
        }
    }, [isOpen, refreshTrigger]);

    const renderFormModel = () => (
        <Modal
            isOpen={showConfirm}
            onClose={() => setShowConfirm(false)}
            title="Edit Stage"
            type="form"
            children={
                <StageForm
                    standards={standards ?? []}
                    stage={stage ?? ''}
                    worldId={worldId ?? 0}
                    onSuccess={() => setShowConfirm(false)}
                />
            }
            actions={
                <>
                    <Button variant="secondary" className="px-16" onClick={() => setShowConfirm(false)}>
                        Cancel
                    </Button>
                    <Button type="submit" className="px-16" form="stage-form">
                        Update
                    </Button>
                </>
            }
        />
    );

    const renderAddMissionModel = () => (
        <Modal
            isOpen={showConfirmAddMission}
            onClose={() => setShowConfirmAddMission(false)}
            title="Add New Mission"
            type="form"
            children={
                <MissionForm
                    grades={grades}
                    stageId={stage?.id ?? 0}
                    onSuccess={() => {
                        setIsOpen(true)
                        setShowConfirmAddMission(false);
                        setRefreshTrigger(prev => prev + 1);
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
                        Create
                    </Button>
                </>
            }
        />
    );


    return (
        <>
            {renderFormModel()}
            {renderAddMissionModel()}

            <div className="mb-4 rounded-xl border">
                <div className="flex lg:flex-row flex-col w-full cursor-pointer items-center justify-between rounded-xl bg-white px-6 py-4">
                    <div className="flex flex-1 items-center gap-4">
                        <span className="lg:text-[18px] text-[16px] font-bold">{stage?.stage_name} {stage?.standard?.name ? ` - ${stage.standard.name}` : ''}</span>
                    </div>

                    <div className="flex items-center lg:gap-4 md:gap-2 gap-1 lg:mt-0 mt-4">
                        <Button variant="secondary" onClick={() => setShowConfirm(true)}>
                            Edit
                        </Button>
                        <Button onClick={() => setShowConfirmAddMission(true)}>Add Mission</Button>

                        <ToggleSwitch
                            enabled={stage?.is_archived}
                            onChange={(value) => toggleStageArchive(stage.id, value)}
                        />
                        <span onClick={() => setIsOpen(!isOpen)} className="ml-2 text-gray-600 cursor-pointer">
                            {isOpen ? (
                                <img src={Images.accordian} className="h-10 w-10" />
                            ) : (
                                <img src={Images.accordian} className="h-10 w-10 rotate-180 transform" />
                            )}
                        </span>
                    </div>
                </div>

                {isOpen && (
                    <div className="p-2 lg:px-6 px-1">
                        {loading ? (
                            <p className="text-gray-500">Loading missions...</p>
                        ) : missions?.length > 0 ? (
                            missions.map((mission: any) => (
                                <MissionCard
                                    key={mission.id}
                                    mission={mission}
                                    stageId={stage?.id}
                                    grades={grades}
                                    onChange={() => {
                                        setIsOpen(false)
                                    }}
                                />
                            ))
                        ) : (
                            <p className="text-gray-500 p-4">No missions available.</p>
                        )}
                    </div>
                )}
            </div>

            {/* Confirmation Modal for Archive Change */}
            {showConfirmArchive && selectedStage && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedStage.newStatus ? 'archive' : 'unarchive'} this?`}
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
                                    router.post(route('admin.mission.change-stage-archive', { id: selectedStage.id }), {
                                        is_archived: selectedStage.newStatus,
                                    });
                                    setShowConfirmArchive(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}
        </>
    );
}
