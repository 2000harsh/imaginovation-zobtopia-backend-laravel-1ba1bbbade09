import SelectTeacher from '@/components/message/selectTeacher';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import clsx from 'clsx';
import { useState } from 'react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Send Praise', href: '/send-praise' },
];

const schema = z.object({
    selectedPraiseId: z.string().min(1, 'Please select a praise message'),
    teacher_ids: z.array(z.number()).min(1, 'Please select at least one teacher'),
});

export default function SendPraise({
    options,
    praises,
    success,
    error,
    uid,
}: {
    options?: any;
    praises?: Record<string, any[]>;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const page = usePage();
    const prefix = page.url.split('/')[1] || '';
    const { errors } = usePage().props as { errors: Record<string, string> };

    const [selectedPraiseId, setSelectedPraiseId] = useState('');
    const [teacher_ids, setSelectedTeacherIds] = useState<number[]>([]);
    const [selectedTeachers, setSelectedTeachers] = useState<any[]>([]);
    const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
    const [resetTeachers, setResetTeachers] = useState(false);

    const handleSelect = (id: string | number) => {
        setSelectedPraiseId(id.toString());
    };

    const isSelected = (id: string | number) => {
        return selectedPraiseId === id.toString();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = schema.safeParse({
            selectedPraiseId,
            teacher_ids,
        });

        if (!result.success) {
            setClientErrors(result.error.flatten().fieldErrors);
            return;
        }

        setClientErrors({});

        router.post(
            route(prefix + '.store-praise'),
            {
                praise_id: selectedPraiseId,
                emoji: 'Praise.png',
                teacher_ids
            },
            {
                onSuccess: () => {
                    setSelectedPraiseId('');
                    setSelectedTeacherIds([]);
                    setSelectedTeachers([]);
                    setResetTeachers(true);
                }
            }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Send Praise" />

            <form onSubmit={handleSubmit} className="bg-white w-full border-4 rounded-3xl p-4">
                <span className="text-[1.375rem] font-medium">Send Praise</span>
                <div className="my-4 border-2" />

                {/* Praise sections */}
                {Object.entries(praises || {}).map(([type, messages]) => (
                    <div className="mt-8" key={type}>
                        <span className='text-[1.25rem] font-medium'>{type}</span>
                        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-2">
                            {messages.map((item: any) => (
                                <div
                                    key={item.id}
                                    className={clsx(
                                        'flex gap-4 border-2 rounded-lg p-6',
                                        isSelected(item.id)
                                            ? 'border-[#57AAF0] text-[#1481DC]'
                                            : 'border-[#E3E5E8]'
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="praise"
                                        value={item.id}
                                        checked={isSelected(item.id)}
                                        onChange={() => handleSelect(item.id)}
                                        className="w-5 h-5"
                                    />
                                    <span className='font-teachers font-medium text-[1rem]'>{item.message}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Praise error */}
                {(clientErrors.selectedPraiseId?.[0] || errors.praise_id) && (
                    <p className="text-red-500 text-sm mt-2">
                        {clientErrors.selectedPraiseId?.[0] || errors.praise_id}
                    </p>
                )}

                {/* Teacher selection */}
                <div className="mt-6">
                    <SelectTeacher
                        onSelectionChange={(ids, fullList) => {
                            setSelectedTeacherIds(ids);
                            setSelectedTeachers(fullList);
                        }}
                        options={options}
                        reset={resetTeachers}
                        from="send-praise"
                    />
                </div>

                {/* Teacher error */}
                {(clientErrors.teacher_ids?.[0] || errors.teacher_ids) && (
                    <p className="text-red-500 text-sm mt-2">
                        {clientErrors.teacher_ids?.[0] || errors.teacher_ids}
                    </p>
                )}

                <div className="flex justify-end gap-4 my-6">
                    <Button variant="secondary" type="button">
                        Cancel
                    </Button>
                    <Button type="submit">Send Message</Button>
                </div>
            </form>
        </AppLayout>
    );
}
