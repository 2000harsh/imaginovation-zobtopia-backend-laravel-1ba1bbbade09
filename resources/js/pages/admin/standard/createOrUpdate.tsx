import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";
import axios from 'axios';
import Select2 from '@/components/ui/select2';

export default function CreateOrUpdate({
    standard,
    success,
    error,
    uid,
}: {
    standard?: any
    success?: any
    error?: any
    uid?: any
}) {    
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = standard?.id ? 'Edit Standard' : 'Add New Standard';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Standard',
            href: '/admin/standard',
        },
        {
            title,
            href: '/admin/standard/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            name: string;
        }>>({
            name: standard?.name ?? '',
        });

    const standardSchema = z.object({
        name: z.string().min(1, "Please enter standard name").max(15),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            standardSchema.parse(data);
            standard?.id
                ? patch(route('admin.standard.update', { id: standard.id }))
                : post(route('admin.standard.store'));
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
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
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">

                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <h2 className="text-xl font-medium mb-5">Standard Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* standard Name */}
                                <div>
                                    <Label htmlFor="name">Standard Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => {
                                            setData('name', e.target.value);
                                        }}                                        
                                        placeholder="Standard Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.name || errors.name} />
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
                                <Link href={route('admin.standard.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {standard?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
