import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Inertia } from '@inertiajs/inertia';
import TinyEditor from '@/components/ui/TinyEditor'
import { z } from "zod";

export default function CreateOrUpdate({
    cms,
    success,
    error,
    uid,
}: {
    cms?: any
    success?: any
    error?: any
    uid?: any
}) {
    const title = cms?.id ? 'Edit CMS' : 'Add New CMS';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const [details, setDetails] = useState('');
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'CMS Management',
            href: '/admin/cms',
        },
        {
            title,
            href: '/admin/cms/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            page_content: string;
        }>>({
            page_content: cms?.page_content ?? '',
        });

    const cmsSchema = z.object({
        page_content: z
            .string()
            .min(2, "Page Content must be at least 2 characters")
            .max(1000, "Question Title cannot exceed 1000 characters"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            cmsSchema.parse(data);
            if (cms?.id) {
                patch(route('admin.cms.update', { id: cms.id }));
            } else {
                post(route('admin.cms.store'));
            }
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title={title} />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">Edit {cms.page_name}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                                {/* Page Content */}
                                <div>
                                    <TinyEditor
                                        value={data.page_content}
                                        onChange={(value) => setData('page_content', value)}
                                    />
                                    <InputError message={clientErrors.page_content || errors.page_content} />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-4">
                            <Button
                                type="button"
                                variant="secondary"
                                disabled={processing}
                                onClick={() => Inertia.visit(route('admin.cms.index'))}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {cms?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
