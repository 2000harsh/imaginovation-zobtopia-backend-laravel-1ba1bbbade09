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

    export default function CreateOrUpdate({
        schools,
        principal,
        success,
        error,
        uid,
    }: {
        schools?: any
        principal?: any
        success?:any
        error?:any
        uid?:any
    }) {
        const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
        const title = principal?.id ? 'Edit Principal' : 'Add New Principal';
        const breadcrumbs: BreadcrumbItem[] = [
            {
                title: 'Principals',
                href: '/admin/principal',
            },
            {
                title,
                href: '/admin/principal/create',
            },
        ];

        const statusOptions = [
            { value: "1", label: "Yes" },
            { value: "0", label: "No" },
        ];

        const schoolOptions = schools.map((school: any) => ({
            value: school.id,
            label: `${school.school_name} - ${school.school_id}`,
        }));

        const { data, setData, patch, errors, processing, post } =
            useForm<Required<{
                principal_id: string;
                principal_first_name: string;
                principal_last_name: string;
                principal_email: string;
                principal_phone_number: string;
                school_id: number;
                is_allowed_to_change_password: string;
                login_email: string;
                password: string;
                confirm_password: string;
            }>>({
                principal_id: principal?.principal_id ?? '',
                principal_first_name: principal?.principal_first_name ?? '',
                principal_last_name: principal?.principal_last_name ?? '',
                principal_email: principal?.principal_email ?? '',
                principal_phone_number: principal?.principal_phone_number ?? '',
                school_id: principal?.school_id ?? '',
                is_allowed_to_change_password: principal?.is_allowed_to_change_password.toString() ?? '',
                login_email: principal?.principal_email ?? '',
                password: principal?.decrypted_password ?? '',
                confirm_password: principal?.decrypted_password ?? ''
        });

        const principalSchema = z.object({
            principal_id: z.string().optional(),
            principal_first_name: z.string().min(1, "Please enter first name").min(2, "First name must be at least 2 characters").max(20, "First name cannot exceed 20 characters"),
            principal_last_name: z.string().min(1, "Please enter last name").min(2, "Last name must be at least 2 characters").max(20, "Last name cannot exceed 20 characters"),
            principal_email: z.string().min(1, "Please enter email").email("Invalid email format").max(30, "Email must not exceed 30 characters"),
            principal_phone_number: z.string().min(1, "Please enter phone number").min(7, "Phone number must be at least 7 characters").max(20, "Phone number must not exceed 20 characters").regex(/^[0-9+\-() ]+$/, "Phone number contains invalid characters"),
            password: z.string().min(1, "Please enter password"),
            confirm_password: z.string().min(1, "Please enter confirm password"),
            school_id: z.coerce.number().min(1, "Please select a school"),
            is_allowed_to_change_password: z.preprocess(
                (val) => (val === "" ? undefined : val),
                z.enum(["0", "1"], {
                    required_error: "Please select whether the principal is allowed to change password",
                })
            ),
            }).refine((data) => data.password === data.confirm_password, {
            message: "Passwords do not match",
            path: ["confirm_password"],
        });

        const submit: FormEventHandler = (e) => {
            e.preventDefault();
            try {
              principalSchema.parse(data);
              principal?.id
                ? patch(route('admin.principal.update', { id: principal.id }))
                : post(route('admin.principal.store'));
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
                <Head title={title}/>
                <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
                </div>
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex flex-col p-6">

                            <form onSubmit={submit} className="space-y-6">
                                <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                                    <h2 className="text-xl font-medium mb-5">Principal Details</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Principal ID */}
                                        {data.principal_id &&
                                        (
                                            <div>
                                                <Label htmlFor="principal_id">Principal ID</Label>
                                                <Input
                                                    id="principal_id"
                                                    type="text"
                                                    value={data.principal_id}
                                                    onChange={(e) => {
                                                        setData('principal_id', e.target.value);
                                                    }}                                                    
                                                    placeholder="Principal ID"
                                                    disabled
                                                    autoComplete='off'
                                                    className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                                />
                                                <InputError message={clientErrors.principal_id || errors.principal_id} />
                                            </div>
                                        )}

                                        {/* Principal First Name */}
                                        <div>
                                            <Label htmlFor="principal_first_name">Principal First Name</Label>
                                            <Input
                                                id="principal_first_name"
                                                type="text"
                                                value={data.principal_first_name}
                                                onChange={(e) => {
                                                    setData('principal_first_name', e.target.value);
                                                }}                                                
                                                placeholder="Principal First Name"
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.principal_first_name || errors.principal_first_name} />
                                        </div>

                                        {/* Principal Last Name */}
                                        <div>
                                            <Label htmlFor="principal_last_name">Principal Last Name</Label>
                                            <Input
                                                id="principal_last_name"
                                                type="text"
                                                value={data.principal_last_name}
                                                onChange={(e) => {
                                                    setData('principal_last_name', e.target.value);
                                                }}                                                
                                                placeholder="Principal Last Name"
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.principal_last_name || errors.principal_last_name} />
                                        </div>

                                        {/* Principal Email */}
                                        <div>
                                            <Label htmlFor="principal_email">Principal Email</Label>
                                            <Input
                                                id="principal_email"
                                                type="email"
                                                value={data.principal_email}
                                                onChange={(e) => {
                                                    setData('principal_email', e.target.value);
                                                }}                                                
                                                placeholder="example@domain.com"
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.principal_email || errors.principal_email} />
                                        </div>

                                        {/* Principal Phone Number */}
                                        <div>
                                            <Label htmlFor="principal_phone_number">Principal Phone Number</Label>
                                            <Input
                                                id="principal_phone_number"
                                                type="text"
                                                value={data.principal_phone_number}
                                                onChange={(e) => {
                                                    setData('principal_phone_number', e.target.value);
                                                }}                                                
                                                placeholder="+91 9876543210"
                                                autoComplete='off'
                                                className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                            />
                                            <InputError message={clientErrors.principal_phone_number ||errors.principal_phone_number} />
                                        </div>

                                        {/* Select School */}
                                        <div>
                                            <Label htmlFor="school_id">Select School</Label>
                                            <Select2
                                                placeholder="Select School"
                                                value={
                                                    schoolOptions.find((opt: any) => opt.value === data.school_id) || null
                                                }
                                                onChange={(selected) => setData("school_id", selected ? Number(selected.value) : 0)}
                                                options={schoolOptions}
                                                isClearable
                                            />
                                            <InputError message={clientErrors.school_id || errors.school_id} />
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
                                                <Label htmlFor="principal_email">Email Address</Label>
                                                <Input
                                                    id="principal_email"
                                                    type="email"
                                                    value={data.principal_email}
                                                    onChange={(e) => {
                                                        setData('principal_email', e.target.value);
                                                    }}                                                    
                                                    placeholder="example@domain.com"
                                                    autoComplete="off"
                                                    className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                                />
                                                <InputError message={clientErrors.principal_email || errors.principal_email} />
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
                                        <Link href={route('admin.principal.index')} >Cancel</Link>
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                    >
                                        {principal?.id ? 'Update' : 'Save'}
                                    </Button>
                                </div>
                            </form>

                    </div>
                </div>
            </AppLayout>
        );
    }
