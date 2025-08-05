import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { z } from 'zod';

import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import QuestionFormSection, { QuestionData } from './questionForm';

const SortableQuestion = ({ id, children }: { id: number; children: React.ReactNode }) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
    const style = { transform: CSS.Transform.toString(transform), transition };
    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            {children}
        </div>
    );
};

interface MissionDetail {
    mission: any;
}

const questionSchema = z.object({
    correctOption: z.string().min(1, 'Correct option is required'),
    options: z.array(z.string().min(1, 'Each option is required')).length(4, 'Exactly 4 options are required'),
    image: z.custom<File | string>((val) => val instanceof File || typeof val === 'string', {
        message: 'Image is required',
    }),
});

export default function CreateOrUpdate({ mission }: MissionDetail) {
    const questionsData: any = mission?.questions ?? null;
    const title = questionsData?.length > 0 ? 'Update Questions' : 'Add Questions';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Missions',
            href: '/admin/mission',
        },
        {
            title: 'World Detail',
            href: '/admin/mission/'+(mission?.stage?.world?.id ?? (mission?.mission?.stage?.world?.id ?? null)),
        },
        {
            title: 'Mission Detail',
            href: '/admin/mission/view-mission/'+mission?.id
        },
        {
            title,
            href: '/admin/mission/create-question'
        }
    ];

    const queryParams = new URLSearchParams(window.location.search);
    const isPractice = queryParams.get('is_practice') ?? '0';
    const questionOptions = [
        { value: '1', label: 'Option 01' },
        { value: '2', label: 'Option 02' },
        { value: '3', label: 'Option 03' },
        { value: '4', label: 'Option 04' },
    ];
    const [questions, setQuestions] = useState<QuestionData[]>(
        questionsData.length > 0
            ? questionsData.map((q: any) => {
                const correct = q.options?.find((o: any) => o.is_correct === 1);
                return {
                    id: q.id,
                    question_id: q.id,
                    image: q.question_image ?? null,
                    question: q.question != 'null' ? q.question : null,
                    correctOption: correct ? String(correct.option_number) : '',
                    options: q.options?.map((o: any) => o.option) ?? ['', '', '', ''],
                    is_practice: q.is_practice
                };
            })
            : [
                {
                    id: Date.now(),
                    question_id: null,
                    image: null,
                    question: '',
                    correctOption: '',
                    options: ['', '', '', ''],
                    is_practice: isPractice ?? '0'
                },
            ]
    );

    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

    const addQuestion = (index: number) => {
        const newQuestion: QuestionData = {
            id: 0,
            question_id: null,
            image: null,
            question: '',
            correctOption: '',
            options: ['', '', '', ''],
            is_practice: isPractice ?? '0'
        };
        const updatedQuestions = [...questions];
        updatedQuestions.splice(index + 1, 0, newQuestion);
        setQuestions(updatedQuestions);
    };

    const removeQuestion = (id: number) => {
        setQuestions(questions.filter((q) => q.id !== id));
    };

    const handleQuestionChange = (index: number, updated: QuestionData) => {
        const updatedQuestions = [...questions];
        updatedQuestions[index] = updated;
        setQuestions(updatedQuestions);
    };

    const handleFileChange = (index: number, file: File) => {
        const updatedQuestions = [...questions];
        updatedQuestions[index].image = file;
        setQuestions(updatedQuestions);
    };

    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = questions.findIndex((q) => q.id === active.id);
            const newIndex = questions.findIndex((q) => q.id === over?.id);
            setQuestions(arrayMove(questions, oldIndex, newIndex));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const errors: Record<string, string> = {};

        questions.forEach((q, idx) => {
            try {
                questionSchema.parse(q);
            } catch (err: any) {
                const validationErrors = err.flatten().fieldErrors;
                if (validationErrors.question) errors[`question_${idx}`] = validationErrors.question[0];
                if (validationErrors.correctOption) errors[`correctOption_${idx}`] = validationErrors.correctOption[0];
                if (validationErrors.options) errors[`options_${idx}`] = validationErrors.options[0];
                if (validationErrors.image) errors[`image_${idx}`] = validationErrors.image[0];
            }
        });

        if (Object.keys(errors).length > 0) {
            setClientErrors(errors);
            return;
        }

        setClientErrors({});

        const formData = new FormData();
        formData.append('mission_id', mission?.id);
        formData.append('is_practice', isPractice);

        questions.forEach((q, index) => {
            formData.append(`questions[${index}][question_id]`, q.id.toString());
            formData.append(`questions[${index}][question]`, q.question);
            formData.append(`questions[${index}][correctOption]`, q.correctOption);
            formData.append('is_practice', q.is_practice);
            q.options.forEach((opt, i) => {
                formData.append(`questions[${index}][options][${i}]`, opt);
            });
            if (q.image) formData.append(`questions[${index}][image]`, q.image);
        });

        // console.log('--- FormData Contents ---');
        // for (const [key, value] of formData.entries()) {
        //     console.log(`${key}:`, value);
        // }

        const method = questionsData?.length > 0 ? 'patch' : 'post';
        const routeName = questionsData?.length > 0 ? 'admin.mission.update-question' : 'admin.mission.store-question';

        if (method === 'patch') {
            formData.append('_method', 'PATCH');
        }
        router.post(route(routeName, { mission_id: mission?.id }), formData, {
            preserveScroll: true,
            forceFormData: true,
            onError: (errors) => {
                console.log('errors =>', errors)

                const normalizedErrors: Record<string, string> = {};

                Object.entries(errors).forEach(([key, message]) => {
                    const match = key.match(/^questions\.(\d+)\.(\w+)$/);
                    if (match) {
                        const [, index, field] = match;
                        normalizedErrors[`${field}_${index}`] = message as string;
                    }
                });
                setClientErrors(normalizedErrors);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-4 rounded-[24px]">
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={questions.map((q) => q.id)} strategy={verticalListSortingStrategy}>
                        {questions.map((question, index) => (
                            <SortableQuestion key={question.id} id={question.id}>
                                <div className={cn(`rounded-[24px] border border-gray-300 p-6 transition-colors`, index % 2 === 0 ? 'bg-white' : 'bg-[#f2f2f2]', 'cursor-grab active:cursor-grabbing')}>
                                    <div className="mb-4 flex items-center justify-between">
                                        <h2 className="text-lg font-bold">Question {index + 1}</h2>
                                        <div className="flex gap-4">
                                            <img src={Images.plus} onClick={() => addQuestion(index)} className="cursor-pointer" />
                                            {questions.length > 1 && (
                                                <img src={Images.minus} onClick={() => removeQuestion(question.id)} className="cursor-pointer" />
                                            )}
                                        </div>
                                    </div>

                                    <QuestionFormSection
                                        question={question}
                                        index={index}
                                        questionOptions={questionOptions}
                                        onChange={handleQuestionChange}
                                        onFileChange={handleFileChange}
                                        errors={clientErrors}
                                    />
                                </div>
                            </SortableQuestion>
                        ))}
                    </SortableContext>
                </DndContext>

                <div className="flex gap-4 justify-start mt-8">
                    <Button type="submit" className="px-10">Save</Button>
                    <Button type="button" variant="secondary" className="px-10" onClick={() => router.visit(route('admin.mission.view-mission', { id: mission?.id }))}>Cancel</Button>
                </div>
            </form>
        </AppLayout>
    );
}
