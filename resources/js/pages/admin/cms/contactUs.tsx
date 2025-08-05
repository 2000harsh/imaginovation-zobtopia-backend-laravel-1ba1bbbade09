import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";

export default function CreateOrUpdate({
    cms,
    success,
    error,
    uid,
 }: {
    cms?: any
    success?:any
    error?:any
    uid?:any
}) {
    const title = cms?.id ? 'Edit Contact Us' : '';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title,
            href: '/admin/cms/create',
        },
    ];

    let parsedCms = {};
    try {
        parsedCms = cms?.page_content ? JSON.parse(cms.page_content) : {};
    } catch (e) {
        console.error("Invalid JSON in cms.page_content:", e);
    }

    const { data, setData, patch, errors, processing } =
        useForm<Required<{
            mobile_number: string;
            question: string;
            answer: string;
        }>>({
            mobile_number: parsedCms?.mobile_number ?? '',
            question: parsedCms?.question ?? '',
            answer: parsedCms?.answer ?? '',
        });

    const cmsSchema = z.object({
         mobile_number: z
            .string()
            .max(20, "Mobile number must not exceed 20 characters"),

        question: z
            .string()
            .min(2, "Question must be at least 2 characters")
            .max(100, "Question cannot exceed 100 characters"),

        answer: z
            .string()
            .min(2, "Answer must be at least 2 characters")
            .max(100, "Answer cannot exceed 100 characters"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            cmsSchema.parse(data);
            patch(route('admin.cms.contact-us-update', { id: cms.id }));
        }catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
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
                                    {/* Mobile Number */}
                                    <div>
                                        <Label htmlFor="mobile_number">Mobile Number</Label>
                                        <Input
                                            id="mobile_number"
                                            type="text"
                                            value={data.mobile_number}
                                            onChange={(e) => setData('mobile_number', e.target.value)}
                                            placeholder="+91 9876543210"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.mobile_number || errors.mobile_number}  />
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
                                        <Input
                                            id="answer"
                                            type="text"
                                            value={data.answer}
                                            onChange={(e) => setData('answer', e.target.value)}
                                            placeholder="Answer"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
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
                                    <Link href={route('admin.school.index')} >Cancel</Link>
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                >
                                    {'Save'}
                                </Button>
                            </div>
                        </form>

                </div>
            </div>
        </AppLayout>
    );
}
