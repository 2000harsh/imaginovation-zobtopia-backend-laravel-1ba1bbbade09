import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";
import Images from '@/themes';

export default function CreateOrUpdate({
    quote,
    roles,
    success,
    error,
    uid,
}: {
    quote?: any
    roles?: any
    success?: any
    error?: any
    uid?: any
}) {
    const title = quote?.id ? 'Edit Quote' : 'Add New Quote';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Quotes',
            href: '/admin/quote',
        },
        {
            title,
            href: '/admin/quote/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            assign_to: string[];
            title: string;
            description: string;
        }>>({
            assign_to: typeof quote?.assign_to === 'string' ? quote.assign_to.split(',') : quote?.assign_to ?? [],
            title: quote?.title ?? '',
            description: quote?.description ?? '',
        });

    const quoteSchema = z.object({
        assign_to: z
            .array(z.enum(["principal", "teacher", "student"]))
            .min(1, { message: "At least one role must be selected" }),
        title: z
            .string()
            .min(1, "Please enter quote title")
            .min(2, "Quote title must be at least 2 characters")
            .max(50, "Quote title cannot exceed 50 characters"),
        description: z
            .string()
            .min(1, "Please enter quote title")
            .min(2, "Quote description must be at least 2 characters")
            .max(70, "Quote description cannot exceed 70 characters"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            quoteSchema.parse(data);

            if (quote?.id) {
                patch(route('admin.quote.update', { id: quote.id }));
            } else {
                post(route('admin.quote.store'));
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
            <Head title={title} />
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

                                {/* Quote Title */}
                                <div>
                                    <Label htmlFor="title">Quote Title </Label>
                                    <Input
                                        id="title"
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="Quote Title"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.title || errors.title} />
                                </div>

                                {/* Quote Description */}
                                <div>
                                    <Label htmlFor="description">Quote Description </Label>
                                    <Input
                                        id="description"
                                        type="text"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Quote Description"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.description || errors.description} />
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
                                <Link href={route('admin.quote.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {quote?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
