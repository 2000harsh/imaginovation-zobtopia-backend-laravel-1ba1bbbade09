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
    schools,
    grade,
    success,
    error,
    uid,
}: {
    schools?: any
    grade?: any
    success?: any
    error?: any
    uid?: any
}) {    
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = grade?.id ? 'Edit Grade' : 'Add New Grade';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Grade Levels',
            href: '/admin/grade',
        },
        {
            title,
            href: '/admin/grade/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            grade_name: string;
            school_id: string;
        }>>({
            grade_name: grade?.grade_name ?? '',
            school_id: grade?.school_id ?? '',
        });

    const schoolOptions = schools?.map((school: any) => ({
        value: school.id,
        label: `${school.school_name} - ${school.school_id}`,
    }));

    const gradeSchema = z.object({
        grade_name: z.string().min(1, "Please enter grade name").max(15),
        school_id: z.coerce.number().min(1, "Please select a school"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            gradeSchema.parse(data);
            grade?.id
                ? patch(route('admin.grade.update', { id: grade.id }))
                : post(route('admin.grade.store'));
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
                            <h2 className="text-xl font-medium mb-5">Grade Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* Select School */}
                                <div>
                                    <Label htmlFor="status">Select School</Label>
                                    <Select2
                                        placeholder="Select School"
                                        value={
                                            schoolOptions.find((opt: any) => opt.value === data.school_id) || null
                                        }
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("school_id", value);
                                        }}
                                        options={schoolOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.school_id || errors.school_id} />
                                </div>                                

                                {/* Grade Name */}
                                <div>
                                    <Label htmlFor="grade_name">Grade Name</Label>
                                    <Input
                                        id="grade_name"
                                        type="text"
                                        value={data.grade_name}
                                        onChange={(e) => {
                                            setData('grade_name', e.target.value);
                                        }}                                        
                                        placeholder="Grade Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.grade_name || errors.grade_name} />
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
                                <Link href={route('admin.grade.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {grade?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
