import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import PracticeStageForm from './practiceStageForm';
import MissionForm from './missionForm';
import QuestionList from '@/pages/admin/mission/questions/questionList'
import PracticeCard from './practice/practiceCard';
interface MissionDetails {
    mission: any;
    grades: any;
    questions?: any;
    success: any;
    error: any;
    uid: any
}

export default function ViewMission({ mission, grades, questions, success, error, uid }: MissionDetails) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Missions',
            href: '/admin/mission',
        },
        {
            title: 'World Detail',
            href: '/admin/mission/'+mission.stage.world.id,
        },
        {
            title: 'Mission Detail',
            href: '/admin/mission/view-mission'+mission?.id
        }
    ];

    const [isOpen, setIsOpen] = useState(false);
    const [showAddPractice, setShowAddPractice] = useState(false);
    const [showConfirmAddMission, setShowConfirmAddMission] = useState(false);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedPractice, setSelectedPractice] = useState<any | null>(null);
    const [loading, setLoading] = useState(false);

    const renderEditOptions = () => {
        return (
            <Button onClick={() => setShowConfirmAddMission(true)}>
                Edit Mission
            </Button>
        );
    };

    const renderAddPractice = () => {
        return (
            <Button onClick={() => setShowAddPractice(true)}>
                Add Practice Missions
            </Button>
        );
    };

    const renderFormModel = () => (
        <Modal
            isOpen={showAddPractice}
            onClose={() => setShowAddPractice(false)}
            title="Add Practice Missions"
            type="form"
            children={
                <PracticeStageForm
                    mission={mission}
                    practiceMission={selectedPractice}
                    onSuccess={() => {
                        setShowAddPractice(false);
                    }}
                />
            }
            actions={
                <>
                    <Button variant="secondary" className="px-16" onClick={() => setShowAddPractice(false)}>
                        Cancel
                    </Button>
                    <Button type="submit" className="px-16" form="practice-form">
                        {selectedPractice?.id ? 'Update' : 'Add'}
                    </Button>
                </>
            }
        />
    );

    const renderAddMissionModel = () => (
        <Modal
            isOpen={showConfirmAddMission}
            onClose={() => setShowConfirmAddMission(false)}
            title="Update New Mission"
            type="form"
            children={
                <MissionForm
                    grades={grades}
                    stageId={mission?.stage_id ?? 0}
                    mission={mission}
                    onSuccess={() => {
                        setShowConfirmAddMission(false);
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

    const togglePracticeArchive = (id: number, newStatus: boolean) => {
        setSelectedPractice({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const togglePracticeStatus = (id: number, newStatus: boolean) => {
        setSelectedPractice({ id, newStatus });
        setShowConfirm(true);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            {renderFormModel()}
            {renderAddMissionModel()}
            <Head title="View Mission" />
            <div className="border-box relative mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">Mission Detail </h2>
                {renderEditOptions()}
            </div>

            <div className="border-box flex lg:flex-row flex-col gap-4 w-full rounded-3xl border-4 bg-white p-6">
                <div className="lg:w-[30%] w-full flex lg:justify-normal justify-center">
                    <img src={mission?.image ?? Images.question} alt="Question img " className="h-[243px] w-[320px]" />
                </div>
                <div className="lg:w-[70%] w-full">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">{mission?.mission_name}</h2>
                    </div>
                    <div className="mt-4 grid gap-4 lg:grid-cols-3 grid-cols-2">
                        <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                            <span className="text-[18px] leading-7 text-black">World</span>
                            <span className="text-[18px] leading-6 font-bold">{mission?.stage?.world?.world_name}</span>
                        </div>
                        <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                            <span className="text-[18px] leading-7 text-black">Stage</span>
                            <span className="text-[18px] leading-6 font-bold">{mission?.stage?.stage_name}</span>
                        </div>
                        <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                            <span className="text-[18px] leading-7 text-black">Grade</span>
                            <span className="text-[18px] leading-6 font-bold">{mission?.grade?.grade_name}</span>
                        </div>
                        <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                            <span className="text-[18px] leading-7 text-black">Difficulty</span>
                            <span className="text-[18px] leading-6 font-bold"> {mission?.difficulty_level ? mission?.difficulty_level?.charAt(0).toUpperCase() + mission?.difficulty_level.slice(1) : 'Easy'}</span>
                        </div>
                        <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                            <span className="text-[18px] leading-7 text-black">Status</span>
                            <span className="text-[18px] leading-6 font-bold">{mission.is_active ? 'Active' : 'Inactive'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ----------------Question Accordian------------------ */}
            <div className="my-6 rounded-xl border bg-white">
                <div className="flex md:flex-row flex-col w-full cursor-pointer items-center justify-between rounded-xl bg-white px-6 py-4">
                    <div className="flex flex-1 md:mb-0 mb-4 items-center gap-4">
                        <span className="text-[18px] font-bold">Questions</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button onClick={() => router.visit(route('admin.mission.create-question', { mission_id: mission?.id }))}>{questions?.length > 0 ? 'Edit' : 'Add'} QUESTIONS</Button>
                        <span onClick={() => setIsOpen(!isOpen)} className="ml-2 cursor-pointer text-gray-600">
                            {isOpen ? (
                                <img src={Images.accordian} className="h-10 w-10" />
                            ) : (
                                <img src={Images.accordian} className="h-10 w-10 rotate-180 transform" />
                            )}
                        </span>
                    </div>
                </div>

                {/* Inner Questions */}
                {isOpen && (
                    <div className="p-2 px-8">
                        {loading ? (
                            <p className="text-gray-500 p-4">Loading missions...</p>
                        ) : questions?.length > 0 ? (
                            <QuestionList questions={questions} />
                        ) : (
                            <p className="text-gray-500 p-4">No missions available.</p>
                        )}
                    </div>
                )}
                {isOpen && <QuestionList questions={[]} />}
            </div>

            <div className="my-6 rounded-xl border bg-white">
                <div className="flex items-center justify-between p-6">
                    <h2 className="text-[18px] font-bold">Practice </h2>
                    {renderAddPractice()}
                </div>

                <div className="grid lg:grid-cols-2 grid-cols-1 gap-4 p-4">
                    {mission.practices?.map((practice: any) => (
                        <PracticeCard
                            key={practice.id}
                            title={practice.mission_name}
                            image={practice.image ?? Images.multipleQuestionImage}
                            isArchived={practice.is_archived}
                            isActive={practice.is_active}
                            onEdit={() => {
                                setSelectedPractice(practice);
                                setShowAddPractice(true);
                            }}
                            onView={() => router.visit(route('admin.mission.view-practice', { id: practice?.id }))}
                            /* onToggleArchive={(value) => togglePracticeArchive(practice.id, value)} */
                            onToggleStatus={(value) => togglePracticeStatus(practice.id, value)}
                        />
                    ))}
                </div>
            </div>

            {/* Confirmation Modal for Status Change */}
            {showConfirm && selectedPractice && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title={`Are you sure you want to ${selectedPractice.newStatus ? 'active' : 'inactive'} this?`}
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
                                    router.post(route('admin.mission.change-practice-mission-status', { id: selectedPractice.id }), {
                                        is_active: selectedPractice.newStatus,
                                    });
                                    setShowConfirm(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}

            {showConfirmArchive && selectedPractice && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedPractice.newStatus ? 'archive' : 'unarchive'} this?`}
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
                                    router.post(route('admin.mission.change-practice-mission-archive', { id: selectedPractice.id }), {
                                        is_archived: selectedPractice.newStatus,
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
        </AppLayout>
    );
}
