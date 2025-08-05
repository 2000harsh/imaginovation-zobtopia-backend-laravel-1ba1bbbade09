import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import VideoUpload from '@/components/ui/videoUploader';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";

export default function CreateOrUpdate({
    tutorial,
    roles,
    success,
    error,
    uid,
 }: {
    tutorial?: any
    roles?: any
    success?:any
    error?:any
    uid?:any
}) {    
    const title = tutorial?.id ? 'Edit Tutorial' : 'Add New Tutorial';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Tutorials',
            href: '/admin/tutorial',
        },
        {
            title,
            href: '/admin/tutorial/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            assign_to: string[];
            heading: string;
            details: string;
            tutorial: File | null;
        }>>({
            assign_to: typeof tutorial?.assign_to === 'string' ? tutorial.assign_to.split(',') : tutorial?.assign_to ?? [],
            heading: tutorial?.heading ?? '',
            details: tutorial?.details ?? '',
            tutorial: null,
    });

    const tutorialSchema = z.object({
        assign_to: z.array(z.enum(["principal", "teacher", "student"])).min(1, {
            message: "At least one role must be selected",
        }),

        heading: z
            .string()
            .min(1, "Please enter heading")
            .min(2, "Heading must be at least 2 characters")
            .max(100, "Heading Title cannot exceed 100 characters"),

        details: z
            .string()
            .min(1, "Please enter details")
            .min(2, "Details must be at least 2 characters")
            .max(500, "Details cannot exceed 500 characters"),

        tutorial: z.any().superRefine((file, ctx) => {
            // Required validation
            if (!tutorial?.id && !file) {
                ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Please upload a tutorial video.",
                });
                return;
            }

            // Skip if file is null (allowed in update mode)
            if (!file) return;

            // File type and size validation
            const allowedTypes = ["video/mp4", "video/webm", "video/ogg"];
            if (!(file instanceof File)) {
                ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Uploaded value must be a file.",
                });
            } else if (!allowedTypes.includes(file.type)) {
                ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Unsupported file type. Only mp4, webm, and ogg are allowed.",
                });
            } else if (file.size > 15 * 1024 * 1024) {
                ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "File size must be under 15MB.",
                });
            }
        }),
    });


    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            tutorialSchema.parse(data);
            if (tutorial?.id) {
                patch(route('admin.tutorial.update', { id: tutorial.id }));
            } else {
                post(route('admin.tutorial.store'));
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

                                {/* Heading */}
                                <div>
                                    <Label htmlFor="heading">Heading</Label>
                                    <Input
                                        id="heading"
                                        type="text"
                                        value={data.heading}
                                        onChange={(e) => setData('heading', e.target.value)}                                        
                                        placeholder="Heading"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.heading || errors.heading}  />
                                </div>

                                {/* Details */}
                                <div>
                                    <Label htmlFor="details">Details</Label>
                                    <Textarea
                                        id="details"
                                        value={data.details ?? ''}
                                        onChange={(e) => setData('details', e.target.value)}                                        
                                        placeholder="Details"
                                        className="mt-1 h-[106px] w-full rounded-[16px] border-[1px] border-[#9197A1]"
                                    />
                                    <InputError message={clientErrors.details || errors.details}  />
                                </div>

                                {/* Attach Video */}
                                <div>
                                    <VideoUpload
                                        value={data.tutorial}
                                        onChange={(file) => setData("tutorial", file ?? null)}
                                        error={clientErrors.tutorial || errors.tutorial}
                                        previewUrl={tutorial?.tutorial_url_full ?? null}
                                    />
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
                                <Link href={route('admin.tutorial.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {tutorial?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
