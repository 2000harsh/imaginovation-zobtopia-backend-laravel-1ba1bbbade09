import { Head, Link, router, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import Modal from '@/components/modal';
import { useState, useRef } from 'react';
import StageForm from './stageForm';

interface AddSectionHeaderProps {
    title: string;
    buttonText: string;
    stage?: any;
    worldId?: number;
    className?: string;
    standards?: [];
}

export default function CreateOrUpdateStage({
    title,
    buttonText,
    stage,
    worldId,
    className,
    standards
}: AddSectionHeaderProps) {

    const [selectedMission, setSelectedMission] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);

    const renderFormModel = () => {
        return (
            <Modal
                isOpen={showConfirm}
                onClose={() => {
                    setShowConfirm(false);
                    setSelectedMission(null);
                }}
                title="Create New Stage"
                type="form"
                children={
                    <>
                        <StageForm
                            standards={standards}
                            stage={stage ?? ''}
                            worldId={worldId ?? 0}
                            onSuccess={() => {
                                setShowConfirm(false);
                                setSelectedMission(null);
                            }}
                        />
                    </>
                }
                actions={
                    <>
                        <Button
                            variant="secondary"
                            className="px-16"
                            onClick={() => {
                                setShowConfirm(false);
                                setSelectedMission(null);
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="px-16"
                            form="stage-form"
                        >
                            Create
                        </Button>
                    </>
                }
            />
        )
    }
    return (
        <>
            <div className={`flex items-center justify-between ${className}`}>
                <h2 className="text-2xl font-semibold text-black">{title}</h2>
                <Button
                    onClick={() => setShowConfirm(true)}
                    className="rounded-full bg-black px-4 py-3 text-sm font-bold text-white hover:bg-gray-800"
                >
                    {buttonText}
                </Button>
            </div>
            {showConfirm && renderFormModel()}
        </>
    );
}
