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
    student,
    success,
    error,
    uid,
}: {
    schools?: any
    grades?: any
    student?: any
    success?: any
    error?: any
    uid?: any
}) {
    var [gradeOptions, setGradeOptions] = useState<any[]>(grades || []);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = student?.id ? 'Edit Student' : 'Add New Student';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Students',
            href: '/admin/student',
        },
        {
            title,
            href: '/admin/student/create',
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

    const activeOptions = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];

    gradeOptions = gradeOptions.map((grade: any) => ({
        value: grade.id,
        label: `${grade.grade_name}`,
    }));

    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            student_id: string;
            student_first_name: string;
            student_last_name: string;
            student_email: string;
            student_phone_number: string;
            school_id: string;
            grade_id: string;
            is_allowed_to_change_password: string;
            password: string;
            confirm_password: string;
            parent_first_name: string;
            parent_last_name: string;
            parent_email: string;
            parent_phone_number: string;
            is_active: string;
        }>>({
            student_id: student?.student_id ?? '',
            student_first_name: student?.student_first_name ?? '',
            student_last_name: student?.student_last_name ?? '',
            student_email: student?.student_email ?? '',
            student_phone_number: student?.student_phone_number ?? '',
            school_id: student?.school_id ?? '',
            grade_id: student?.grade_id ?? '',
            is_allowed_to_change_password: student?.is_allowed_to_change_password.toString() ?? '',
            password: student?.decrypted_password ?? '',
            confirm_password: student?.decrypted_password ?? '',
            parent_first_name: student?.parent_first_name ?? '',
            parent_last_name: student?.parent_last_name ?? '',
            parent_email: student?.parent_email ?? '',
            parent_phone_number: student?.parent_phone_number ?? '',
            is_active: student?.is_active.toString() ?? ''
        });

    const studentSchema = z.object({
        student_id: z.string().optional(),
        student_first_name: z.string().min(1, "Please enter student first name").min(2, "Student first name must be at least 2 characters").max(100),
        student_last_name: z.string().min(1, "Please enter student last name").min(2, "Student last name must be at least 2 characters").max(100),
        student_email: z.string().min(1, "Please enter student email").email("Invalid email format").max(100),
        student_phone_number: z.string().min(1, "Please enter student phone number").min(7, "Student phone number must be at least 7 characters").max(20, "Student phone number must not exceed 20 characters").regex(/^[0-9+\-() ]+$/, "Student phone number contains invalid characters"),
        password: z.string().min(1, "Please enter password"),
        confirm_password: z.string().min(1, "Please enter confirm password"),
        school_id: z.coerce.number().min(1, "Please select a school"),
        grade_id: z.coerce.number().min(1, "Please select a grade"),
        parent_first_name: z.string().min(1, "Please enter parent first name").min(2, "Parent first name must be at least 2 characters").max(100),
        parent_last_name: z.string().min(1, "Please enter parent last name").min(2, "Parent last name must be at least 2 characters").max(100),
        parent_email: z.string().min(1, "Please enter parent email").email("Invalid email format").max(100),
        parent_phone_number: z.string().min(1, "Please enter parent phone number").min(7, "Parent phone number must be at least 7 characters").max(20, "Parent phone number must not exceed 20 characters").regex(/^[0-9+\-() ]+$/, "Parent phone number contains invalid characters"),
        is_allowed_to_change_password: z.preprocess(
            (val) => (val === "" ? undefined : val),
            z.enum(["0", "1"], {
                required_error: "Please select whether the student is allowed to change password",
            })
        ),
        is_active: z.preprocess(
            (val) => (val === "" ? undefined : val),
            z.enum(["0", "1"], {
                required_error: "Please select status",
            })
        ),
    }).refine((data) => data.password === data.confirm_password, {
        message: "Passwords do not match",
        path: ["confirm_password"],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            studentSchema.parse(data);
            student?.id
                ? patch(route('admin.student.update', { id: student.id }))
                : post(route('admin.student.store'));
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
            const response = await axios.get(route('admin.grade.by-school', { school: schoolId }));
            setGradeOptions(response.data.grades);
        } catch (error) {
            console.error("Failed to fetch grade", error);
            setGradeOptions([]);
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
                            <h2 className="text-xl font-medium mb-5">Student Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Student ID */}
                                {data?.student_id &&
                                    (
                                        <div>
                                            <Label htmlFor="student_id">Student ID</Label>
                                            <Input
                                                id="student_id"
                                                type="text"
                                                value={data.student_id}
                                                onChange={(e) => {
                                                    setData('student_id', e.target.value);
                                                }}
                                                placeholder="Student ID"
                                                disabled
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.student_id || errors.student_id} />
                                        </div>
                                    )}

                                {/* Student First Name */}
                                <div>
                                    <Label htmlFor="student_first_name">Student First Name</Label>
                                    <Input
                                        id="student_first_name"
                                        type="text"
                                        value={data.student_first_name}
                                        onChange={(e) => {
                                            setData('student_first_name', e.target.value);
                                        }}
                                        placeholder="Student First Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.student_first_name || errors.student_first_name} />
                                </div>

                                {/* Student Last Name */}
                                <div>
                                    <Label htmlFor="student_last_name">Student Last Name</Label>
                                    <Input
                                        id="student_last_name"
                                        type="text"
                                        value={data.student_last_name}
                                        onChange={(e) => {
                                            setData('student_last_name', e.target.value);
                                        }}
                                        placeholder="Student Last Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.student_last_name || errors.student_last_name} />
                                </div>

                                {/* Student Email */}
                                <div>
                                    <Label htmlFor="student_email">Student Email</Label>
                                    <Input
                                        id="student_email"
                                        type="email"
                                        value={data.student_email}
                                        onChange={(e) => {
                                            setData('student_email', e.target.value);
                                        }}
                                        placeholder="example@domain.com"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.student_email || errors.student_email} />
                                </div>

                                {/* Student Phone Number */}
                                <div>
                                    <Label htmlFor="student_phone_number">Student Phone Number</Label>
                                    <Input
                                        id="student_phone_number"
                                        type="text"
                                        value={data.student_phone_number}
                                        onChange={(e) => {
                                            setData('student_phone_number', e.target.value);
                                        }}
                                        placeholder="+91 9876543210"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.student_phone_number || errors.student_phone_number} />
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

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <Select2
                                        placeholder="Select Status"
                                        value={activeOptions.find((opt: any) => opt.value === data.is_active) || null}
                                        onChange={(selected) => {
                                            const value = selected?.value ?? "";
                                            setData("is_active", value);
                                        }}
                                        options={activeOptions}
                                        isClearable
                                    />
                                    <InputError message={clientErrors.is_active || errors.is_active} />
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
                                        <Label htmlFor="is_allowed_to_change_password">Allow to change password?</Label>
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
                                        <Label htmlFor="student_email">Email Address</Label>
                                        <Input
                                            id="student_email"
                                            type="email"
                                            value={data.student_email}
                                            onChange={(e) => {
                                                setData('student_email', e.target.value);
                                            }}
                                            placeholder="example@domain.com"
                                            autoComplete="off"
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.student_email || errors.student_email} />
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

                        <div className="space-y-6">
                            <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                                <h2 className="text-xl font-medium mb-5">Parent Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Parent First Name */}
                                    <div>
                                        <Label htmlFor="parent_first_name">Parent First Name</Label>
                                        <Input
                                            id="parent_first_name"
                                            type="text"
                                            value={data.parent_first_name}
                                            onChange={(e) => {
                                                setData('parent_first_name', e.target.value);
                                            }}
                                            placeholder="Parent First Name"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.parent_first_name || errors.parent_first_name} />
                                    </div>

                                    {/* Parent Last Name */}
                                    <div>
                                        <Label htmlFor="parent_last_name">Parent Last Name</Label>
                                        <Input
                                            id="parent_last_name"
                                            type="text"
                                            value={data.parent_last_name}
                                            onChange={(e) => {
                                                setData('parent_last_name', e.target.value);
                                            }}
                                            placeholder="Parent Last Name"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.parent_last_name || errors.parent_last_name} />
                                    </div>

                                    {/* Parent Email */}
                                    <div>
                                        <Label htmlFor="parent_email">Parent Email</Label>
                                        <Input
                                            id="parent_email"
                                            type="email"
                                            value={data.parent_email}
                                            onChange={(e) => {
                                                setData('parent_email', e.target.value);
                                            }}
                                            placeholder="example@domain.com"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.parent_email || errors.parent_email} />
                                    </div>

                                    {/* Parent Phone Number */}
                                    <div>
                                        <Label htmlFor="parent_phone_number">Parent Phone Number</Label>
                                        <Input
                                            id="parent_phone_number"
                                            type="text"
                                            value={data.parent_phone_number}
                                            onChange={(e) => {
                                                setData('parent_phone_number', e.target.value);
                                            }}
                                            placeholder="+91 9876543210"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.parent_phone_number || errors.parent_phone_number} />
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
                                <Link href={route('admin.student.index')} >Cancel</Link>
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {student?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
