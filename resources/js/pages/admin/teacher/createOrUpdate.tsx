import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import Select2 from '@/components/ui/select2';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";
import axios from 'axios';

export default function CreateOrUpdate({
    schools,
    grades,
    teacher,
    success,
    error,
    uid,
}: {
    schools?: any
    grades?: any,
    teacher?: any
    success?: any
    error?: any
    uid?: any
}) {
    var [gradeOptions, setGradeOptions] = useState<any[]>(grades || []);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = teacher?.id ? 'Edit Teacher' : 'Add New Teacher';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Teachers',
            href: '/admin/teacher',
        },
        {
            title,
            href: '/admin/teacher/create',
        },
    ];

    const schoolOptions = schools.map((school: any) => ({
        value: school.id,
        label: `${school.school_name} - ${school.school_id}`,
    }));

    const statusOptions = [
        { value: "1", label: "Yes" },
        { value: "0", label: "No" },
    ];

    gradeOptions = gradeOptions.map((grade: any) => ({
        value: grade.id,
        label: `${grade.grade_name}`,
    }));


    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            teacher_id: string;
            teacher_first_name: string;
            teacher_last_name: string;
            teacher_email: string;
            teacher_phone_number: string;
            school_id: string;
            grade_id: any[];
            is_allowed_to_change_password: string;
            login_email: string;
            password: string;
            confirm_password: string;
        }>>({
            teacher_id: teacher?.teacher_id ?? '',
            teacher_first_name: teacher?.teacher_first_name ?? '',
            teacher_last_name: teacher?.teacher_last_name ?? '',
            teacher_email: teacher?.teacher_email ?? '',
            teacher_phone_number: teacher?.teacher_phone_number ?? '',
            school_id: teacher?.school_id ?? '',
            grade_id: Array.isArray(teacher?.grades) ? teacher.grades[0].id : [],
            is_allowed_to_change_password: teacher?.is_allowed_to_change_password.toString() ?? '',
            login_email: teacher?.teacher_email ?? '',
            password: teacher?.decrypted_password ?? '',
            confirm_password: teacher?.decrypted_password ?? ''
        });

    const teacherSchema = z.object({
        teacher_id: z.string().optional(),
        teacher_first_name: z.string().min(1, "Please enter first name").min(2, "First name must be at least 2 characters").max(100),
        teacher_last_name: z.string().min(1, "Please enter last name").min(2, "Last name must be at least 2 characters").max(100),
        teacher_email: z.string().min(1, "Please enter email").email("Invalid email format").max(30, "Email must not exceed 30 characters"),
        teacher_phone_number: z.string().min(1, "Please enter phone number").min(7, "Phone number must be at least 7 characters").max(20, "Phone number must not exceed 20 characters"),
        password: z.string().min(1, "Please enter password"),
        confirm_password: z.string().min(1, "Please enter confirm password"),
        school_id: z.coerce.number().min(1, "Please select a school"),
        grade_id: z.number().min(1, "Please select a grade"),
        is_allowed_to_change_password: z.preprocess(
            (val) => (val === "" ? undefined : val),
            z.enum(["0", "1"], {
                required_error: "Please select whether the teacher is allowed to change password",
            })
        ),
    }).refine((data) => data.password === data.confirm_password, {
        message: "Passwords do not match",
        path: ["confirm_password"],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            teacherSchema.parse(data);
            teacher?.id
                ? patch(route('admin.teacher.update', { id: teacher.id }))
                : post(route('admin.teacher.store'));
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    const fetchGradeBySchool = async (schoolId: string) => {
        if (!schoolId) {
            setGradeOptions([]);
            return;
        }
        try {
            let selectedGradeId = '';
            if(teacher?.id){
                selectedGradeId = Array.isArray(teacher?.grades) ? teacher.grades[0].id : '';
            }

            const response = await axios.get(route('admin.grade.by-school', { school: schoolId, grade: selectedGradeId }));
            setGradeOptions(response.data.grades);
        } catch (error) {
            console.error("Failed to fetch grade", error);
            setGradeOptions([]);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title='Add New Teacher' />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">

                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <h2 className="text-xl font-medium mb-5">Teacher Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Teacher ID */}
                                {data.teacher_id &&
                                    (
                                        <div>
                                            <Label htmlFor="teacher_id">Teacher ID</Label>
                                            <Input
                                                id="teacher_id"
                                                type="text"
                                                value={data.teacher_id}
                                                onChange={(e) => {
                                                    setData('teacher_id', e.target.value);
                                                }}
                                                placeholder="Teacher ID"
                                                disabled
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.teacher_id || errors.teacher_id} />
                                        </div>
                                    )}

                                {/* Teacher First Name */}
                                <div>
                                    <Label htmlFor="teacher_first_name">Teacher First Name</Label>
                                    <Input
                                        id="teacher_first_name"
                                        type="text"
                                        value={data.teacher_first_name}
                                        onChange={(e) => {
                                            setData('teacher_first_name', e.target.value);
                                        }}
                                        placeholder="Teacher First Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.teacher_first_name || errors.teacher_first_name} />
                                </div>

                                {/* Teacher Last Name */}
                                <div>
                                    <Label htmlFor="teacher_last_name">Teacher Last Name</Label>
                                    <Input
                                        id="teacher_last_name"
                                        type="text"
                                        value={data.teacher_last_name}
                                        onChange={(e) => {
                                            setData('teacher_last_name', e.target.value);
                                        }}
                                        placeholder="Teacher Last Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.teacher_last_name || errors.teacher_last_name} />
                                </div>

                                {/* Teacher Email */}
                                <div>
                                    <Label htmlFor="teacher_email">Teacher Email</Label>
                                    <Input
                                        id="teacher_email"
                                        type="email"
                                        value={data.teacher_email}
                                        onChange={(e) => {
                                            setData('teacher_email', e.target.value);
                                        }}
                                        placeholder="example@domain.com"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.teacher_email || errors.teacher_email} />
                                </div>

                                {/* Teacher Phone Number */}
                                <div>
                                    <Label htmlFor="teacher_phone_number">Teacher Phone Number</Label>
                                    <Input
                                        id="teacher_phone_number"
                                        type="text"
                                        value={data.teacher_phone_number}
                                        onChange={(e) => {
                                            setData('teacher_phone_number', e.target.value);
                                        }}
                                        placeholder="+91 9876543210"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.teacher_phone_number || errors.teacher_phone_number} />
                                </div>

                                {/* Select School */}
                                <div>
                                    <Label htmlFor="school_id">Select School</Label>
                                    <Select2
                                        placeholder="Select School"
                                        value={schoolOptions.find((opt: any) => opt.value === data.school_id) || null}
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("school_id", value);
                                            setData("grade_id", '');
                                            fetchGradeBySchool(value);
                                        }}
                                        options={schoolOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.school_id || errors.school_id} />
                                </div>

                                {/* Grade */}
                                <div>
                                    <Label htmlFor="grade_id">Select Grade</Label>
                                    <Select2
                                        placeholder="Select Grade"
                                        value={gradeOptions.find((opt: any) => opt.value === data.grade_id) || null}
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("grade_id", value);
                                        }}
                                        options={gradeOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.grade_id || errors.grade_id} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                                <h2 className="text-xl font-medium mb-5">Login Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Allow to change password? */}
                                    <div>
                                        <Label htmlFor="status">Allow to change password?</Label>
                                        <Select2
                                            placeholder="Allowed to change password?"
                                            value={
                                                statusOptions.find((opt: any) => String(opt.value) === String(data.is_allowed_to_change_password)) || null
                                            }
                                            onChange={(selected) => setData("is_allowed_to_change_password", selected?.value ?? "")}
                                            options={statusOptions}
                                            isClearable
                                        />
                                        <InputError message={clientErrors.is_allowed_to_change_password || errors.is_allowed_to_change_password} />
                                    </div>

                                    {/* Email Address */}
                                    <div>
                                        <Label htmlFor="teacher_email">Email Address</Label>
                                        <Input
                                            id="teacher_email"
                                            type="email"
                                            value={data.teacher_email}
                                            onChange={(e) => {
                                                setData('teacher_email', e.target.value);
                                            }}
                                            placeholder="example@domain.com"
                                            autoComplete="off"
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.teacher_email || errors.teacher_email} />
                                    </div>

                                    {/* Password */}
                                    <div className="relative">
                                        <Label htmlFor="password">Password</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => {
                                                setData('password', e.target.value);
                                            }}
                                            placeholder="Abcd@123"
                                            autoComplete='off'
                                            toggleable
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.password || errors.password} />
                                    </div>

                                    {/* Confirm Password */}
                                    <div className='relative'>
                                        <Label htmlFor="confirm_password">Confirm Password</Label>
                                        <Input
                                            id="confirm_password"
                                            type="password"
                                            value={data.confirm_password}
                                            onChange={(e) => {
                                                setData('confirm_password', e.target.value);
                                            }}
                                            placeholder="Abcd@123"
                                            autoComplete='off'
                                            toggleable
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.confirm_password || errors.confirm_password} />
                                    </div>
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
                                <Link href={route('admin.teacher.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {teacher?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
