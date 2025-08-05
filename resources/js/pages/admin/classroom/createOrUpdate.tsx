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
    grades,
    classroom,
    success,
    error,
    uid,
}: {
    schools?: any
    grades?: any
    classroom?: any
    success?: any
    error?: any
    uid?: any
}) {
    var [gradeOptions, setGradeOptions] = useState<any[]>(grades || []);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = classroom?.id ? 'Edit Class' : 'Add New Class';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Classes',
            href: '/admin/class',
        },
        {
            title,
            href: '/admin/class/create',
        },
    ];

    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            class_name: string;
            school_id: string;
            grade_id: string;
            is_active: string;
        }>>({
            class_name: classroom?.class_name ?? '',
            school_id: classroom?.school_id ?? '',
            grade_id: classroom?.grade_id?? '',
            is_active: classroom?.is_active.toString() ?? '',
        });

    const schoolOptions = schools?.map((school: any) => ({
        value: school.id,
        label: `${school.school_name} - ${school.school_id}`,
    }));

    gradeOptions = gradeOptions?.map((grade: any) => ({
        value: grade.id,
        label: `${grade.grade_name}`,
    }));

    const statusOptions = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];


    const classSchema = z.object({
        class_name: z.string().min(1, "Please enter class name").max(100),
        school_id: z.coerce.number().min(1, "Please select a school"),
        grade_id: z.coerce.number().min(1, "Please select a grade"),
        is_active: z.preprocess(
            (val) => (val === "" ? undefined : val),
            z.enum(["0", "1"], {
                required_error: "Please select status",
            })
        ),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            classSchema.parse(data);
            classroom?.id
                ? patch(route('admin.class.update', { id: classroom?.id }))
                : post(route('admin.class.store'));
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    const fetchGradesBySchool = async (schoolId: string) => {
        if (!schoolId) {
            setGradeOptions([]);
            return;
        }
        try {
            const response = await axios.get(route('admin.grade.by-school', { school: schoolId }));
            setGradeOptions(response.data.grades);
        } catch (error) {
            console.error("Failed to fetch grades", error);
            setGradeOptions([]);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title='Add New Class' />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">

                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <h2 className="text-xl font-medium mb-5">Class Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* Select School */}
                                <div>
                                    <Label htmlFor="school_id">Select School</Label>
                                    <Select2
                                        placeholder="Select School"
                                        value={
                                            schoolOptions.find((opt: any) => opt.value === data.school_id) || null
                                        }
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("school_id", value);
                                            fetchGradesBySchool(value)
                                        }}
                                        options={schoolOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.school_id || errors.school_id} />
                                </div>

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <Select2
                                        placeholder="Select Status"
                                        value={
                                            statusOptions.find((opt: any) => opt.value === data.is_active) || null
                                        }
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("is_active", value);
                                        }}
                                        options={statusOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.is_active || errors.is_active} />
                                </div>

                                {/* Select Grade */}
                                <div>
                                    <Label htmlFor="grade_id">Select Grade</Label>
                                    <Select2
                                        placeholder="Select Grade"
                                        value={
                                            gradeOptions.find((opt: any) => opt.value === data.grade_id) || null
                                        }
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("grade_id", value);
                                        }}
                                        options={gradeOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.grade_id || errors.grade_id} />
                                </div>

                                {/* Class Name */}
                                <div>
                                    <Label htmlFor="class_name">Class Name</Label>
                                    <Input
                                        id="class_name"
                                        type="text"
                                        value={data.class_name}
                                        onChange={(e) => setData('class_name', e.target.value)}                                        
                                        placeholder="Class Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.class_name || errors.class_name} />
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
                                <Link href={route('admin.class.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {classroom?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
