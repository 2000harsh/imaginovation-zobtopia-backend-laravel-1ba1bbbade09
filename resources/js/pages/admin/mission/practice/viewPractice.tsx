import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import PracticeStageForm from '../practiceStageForm';
import QuestionList from '@/pages/admin/mission/questions/questionList'
import ToggleSwitch from '@/components/toogle-switch';

interface MissionDetails {
    practice: any;
    success: any;
    error: any;
    uid: any
}

export default function ViewMission({ practice, success, error, uid }: MissionDetails) {
    const [isOpen, setIsOpen] = useState(false);
    const [showAddPractice, setShowAddPractice] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedPractice, setSelectedPractice] = useState<any | null>(null);

    const togglePracticeStatus = (id: number, newStatus: boolean) => {
        setSelectedPractice({ id, newStatus });
        setShowConfirm(true);
    };

    const renderEditOptions = () => {
        return (
            <Button
                onClick={() => {
                    setShowAddPractice(true);
                }}>
                Edit Practice Mission
            </Button>
        );
    };

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Missions',
            href: '/admin/mission',
        },
        {
            title: 'World Detail',
            href: '/admin/mission/'+practice?.mission?.stage?.world?.id
        },
        {
            title: 'Mission Detail',
            href: '/admin/mission/view-mission/'+practice.mission_id
        },
        {
            title: 'Practice Mission Detail',
            href: '/admin/mission/view-practice/'+practice.id
        }
    ];

    const renderFormModel = () => (
        <Modal
            isOpen={showAddPractice}
            onClose={() => setShowAddPractice(false)}
            title="Add Practice Missions"
            type="form"
            children={
                <PracticeStageForm
                    practiceMission={practice}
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
                        {practice?.id ? 'Update' : 'Add'}
                    </Button>
                </>
            }
        />
    );
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            {renderFormModel()}
            <Head title="Practice Mission Detail" />
            <div className="border-box relative mb-6 flex md:flex-row flex-col items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">Practice Mission Detail </h2>
                {renderEditOptions()}
            </div>

            <div className="border-box flex w-full rounded-3xl gap-4 items-center border-4 bg-white p-6">
                <div className="">
                    <img src={practice?.image ?? Images.question} alt="Question img " className="h-[6rem] w-[8rem]" />
                </div>
                <div className="">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">{practice?.mission_name}</h2>
                        <ToggleSwitch
                            enabled={practice.is_active}
                            onChange={() => togglePracticeStatus(practice.id, !practice.is_active)}
                        />
                    </div>
                </div>
            </div>

            {/* ----------------Question Accordian------------------ */}
            <div className="my-6 rounded-xl border bg-white">
                <div className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-6 py-4">
                    <div className="flex flex-1 items-center gap-4">
                        <span className="text-[18px] font-bold">Questions</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button onClick={() => router.visit(route('admin.mission.create-question', { mission_id: practice?.id, is_practice: true }))}>{practice?.questions?.length > 0 ? 'Edit' : 'Add'} QUESTIONS</Button>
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
                        ) : practice?.questions?.length > 0 ? (
                            <QuestionList questions={practice?.questions} />
                        ) : (
                            <p className="text-gray-500 p-4">No Question Available.</p>
                        )}
                    </div>
                )}
                {isOpen && <QuestionList questions={[]} />}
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
                                    },{
                                        onError: (errors) => {
                                        console.error(errors);
                                        }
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
        </AppLayout>
    );
}
