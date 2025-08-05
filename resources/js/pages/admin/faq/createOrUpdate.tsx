import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { z } from "zod";

export default function CreateOrUpdate({
    faq,
    roles,
    success,
    error,
    uid,
 }: {
    faq?: any
    roles?: any
    success?:any
    error?:any
    uid?:any
}) {
    const title = faq?.id ? 'Edit FAQ' : 'Add New FAQ';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'FAQ Management',
            href: '/admin/faq',
        },
        {
            title,
            href: '/admin/faq/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            assign_to: string[];
            question: string;
            answer: string;
        }>>({
            assign_to: typeof faq?.assign_to === 'string' ? faq.assign_to.split(',') : faq?.assign_to ?? [],
            question: faq?.question ?? '',
            answer: faq?.answer ?? '',
    });

    const faqSchema = z.object({
        assign_to: z.array(z.enum(["principal", "teacher", "student"])).min(1, {
            message: "At least one role must be selected",
        }),

        question: z
            .string()
            .min(1, "Please enter question")
            .min(2, "Question must be at least 2 characters")
            .max(100, "Question Title cannot exceed 100 characters"),

        answer: z
            .string()
            .min(1, "Please enter answer")
            .min(2, "Answer must be at least 2 characters")
            .max(500, "Answer cannot exceed 500 characters"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            faqSchema.parse(data);
            if (faq?.id) {
                patch(route('admin.faq.update', { id: faq.id }));
            } else {
                post(route('admin.faq.store'));
            }
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    const handleCheckboxChange = (role: string) => {
        if (data.assign_to.includes(role)) {
            setData('assign_to', data.assign_to.filter((r) => r !== role));
        } else {
            setData('assign_to', [...data.assign_to, role]);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title={title}/>
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">

                                {/* Assigned To */}
                                <div>
                                    <Label htmlFor="assign_to">Assigned To</Label>
                                    <div className="flex lg:gap-6 gap-3">
                                        {roles.map((role: any) => (
                                            <label key={role} className="flex items-center gap-2 cursor-pointer">
                                                <Checkbox
                                                    checked={data.assign_to.includes(role)}
                                                    onCheckedChange={() => handleCheckboxChange(role)}
                                                />
                                                <span>{role?.charAt(0).toUpperCase() + role?.slice(1)}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <InputError message={clientErrors.assign_to || errors.assign_to} />
                                </div>

                                {/* Question */}
                                <div>
                                    <Label htmlFor="question">Question</Label>
                                    <Input
                                        id="question"
                                        type="text"
                                        value={data.question}
                                        onChange={(e) => setData('question', e.target.value)}                                        
                                        placeholder="Question"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.question || errors.question}  />
                                </div>

                                {/* Answer */}
                                <div>
                                    <Label htmlFor="answer">Answer</Label>
                                    <Textarea
                                        id="answer"
                                        value={data.answer ?? ''}
                                        onChange={(e) => setData('answer', e.target.value)}                                        
                                        placeholder="Answer"
                                        className="mt-1 h-[106px] w-full rounded-[16px] border-[1px] border-[#9197A1]"
                                    />
                                    <InputError message={clientErrors.answer || errors.answer}  />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-4">
                            <Button
                                type="button"
                                variant="secondary"
                                disabled={processing}
                                asChild
                            >
                                <Link href={route('admin.faq.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {faq?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
