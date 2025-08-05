import { Head, useForm, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import DateInput from '@/components/ui/date-input';
import Select2 from '@/components/ui/select2';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { z } from "zod";
import Images from '@/themes';

export default function CreateOrUpdate({
    school,
    success,
    error,
    uid,
 }: {
    school?: any
    success?:any
    error?:any
    uid?:any
}) {
    const title = school?.id ? 'Edit School' : 'Add New School';
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Schools',
            href: '/admin/school',
        },
        {
            title,
            href: '/admin/school/create',
        },
    ];

    const statusOptions = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];

    const archiveOptions = [
        { value: "1", label: "Yes" },
        { value: "0", label: "No" },
    ];

    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            school_id: string;
            school_name: string;
            school_email: string;
            phone_number: string;
            school_domain: string;
            is_active: string;
            contract_end_date: string;
            is_archived?: string;
        }>>({
            school_id: school?.school_id ?? '',
            school_name: school?.school_name ?? '',
            school_email: school?.school_email ?? '',
            phone_number: school?.phone_number ?? '',
            school_domain: school?.school_domain ?? '',
            is_active: school?.is_active?.toString() ?? '',
            contract_end_date: school?.contract_end_date ?? '',
            is_archived: school?.is_archived?.toString() ?? '0',
        });

    const schoolSchema = z.object({
        school_id: z.string().optional(),
        school_name: z
            .string()
            .min(1, "Please enter school name")
            .min(2, "School name must be at least 2 characters")
            .max(100, "School name cannot exceed 100 characters"),

        school_email: z
            .string()
            .min(1, "Please enter school email")
            .email("Invalid email format")
            .max(30, "Email must not exceed 30 characters"),

        phone_number: z
            .string()
            .min(1, "Please enter phone number")
            .min(7, "Phone number must be at least 7 characters")
            .max(20, "Phone number must not exceed 20 characters")
            .regex(/^[0-9+\-() ]+$/, "Phone number contains invalid characters"),

        school_domain: z
            .string()
            .min(1, "Please enter school domain")
            .regex(/^(?!:\/\/)([a-zA-Z0-9-_]+\.)+[a-zA-Z]{2,}$/,"Invalid domain format"),

        is_active: z.enum(["0", "1"], {
            errorMap: () => ({ message: "Please select status" }),
        }),

        contract_end_date: z
            .string()
            .min(1, "Please enter contract end date"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            schoolSchema.parse(data);
            if(school?.id){
                patch(route('admin.school.update', { id: school.id }));
            }else{
                post(route('admin.school.store'));
            }
        }catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.flatten().fieldErrors;
                const newErrors = Object.fromEntries(
                  Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
                );
                setClientErrors(newErrors);
            } else {
                // Optionally handle unexpected errors
                setClientErrors({ general: 'An unexpected error occurred.' });
            }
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
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* School ID */}
                                    {school?.id && ( <div>
                                        <Label htmlFor="id">School ID</Label>
                                        <Input
                                            id="id"
                                            type="text"
                                            value={data.school_id}
                                            onChange={(e) => setData('school_id', e.target.value)}
                                            placeholder="School ID"
                                            disabled
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.school_id || errors.school_id}  />
                                    </div>)}

                                    {/* School Name */}
                                    <div>
                                        <Label htmlFor="school_name">School Name</Label>
                                        <Input
                                            id="school_name"
                                            type="text"
                                            value={data.school_name}
                                            onChange={(e) => setData('school_name', e.target.value)}
                                            placeholder="School Name"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.school_name || errors.school_name}  />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <Label htmlFor="school_email">School Email</Label>
                                        <Input
                                            id="school_email"
                                            type="email"
                                            value={data.school_email}
                                            onChange={(e) => setData('school_email', e.target.value)}
                                            placeholder="example@domain.com"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.school_email || errors.school_email}  />
                                    </div>

                                    {/* Phone Number */}
                                    <div>
                                        <Label htmlFor="phone_number">Phone Number</Label>
                                        <Input
                                            id="phone_number"
                                            type="text"
                                            value={data.phone_number}
                                            onChange={(e) => setData('phone_number', e.target.value)}
                                            placeholder="+91 9876543210"
                                            autoComplete='off'
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.phone_number || errors.phone_number}  />
                                    </div>

                                    {/* Domain */}
                                    <div>
                                        <Label htmlFor="school_domain">School Domain</Label>
                                        <Input
                                            id="school_domain"
                                            type="text"
                                            value={data.school_domain}
                                            onChange={(e) => setData('school_domain', e.target.value)}
                                            placeholder="example.data.com"
                                            autoComplete='off'
                                            disabled={school?.id ? true : false}
                                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                        />
                                        <InputError message={clientErrors.school_domain || errors.school_domain}  />
                                    </div>

                                    {/* Contract End Date */}
                                    <div>
                                        <Label htmlFor="contract_end_date">Contract End Date</Label>
                                        <DateInput
                                            id="contract_end_date"
                                            value={data.contract_end_date}
                                            onChange={(val) => setData('contract_end_date', val)}
                                            disablePast
                                            icon={<img src={Images.calender} />}
                                        />
                                        <InputError message={clientErrors.contract_end_date || errors.contract_end_date}  />
                                    </div>

                                    {/* Status */}
                                    <div>
                                        <Label htmlFor="status">Status</Label>
                                        <Select2
                                            placeholder="Select status"
                                            value={
                                                statusOptions.find((opt) => String(opt.value) === String(data.is_active)) || null
                                            }
                                            onChange={(selected) => setData("is_active", selected?.value ?? "")}
                                            options={statusOptions}
                                            isClearable
                                        />
                                        <InputError message={clientErrors.is_active || errors.is_active}  />
                                    </div>


                                    {/* Archived */}
                                    <div>
                                        <Label htmlFor="archived">Archived</Label>
                                        <Select2
                                            placeholder="Select archived"
                                            value={
                                                archiveOptions.find((opt) => String(opt.value) === String(data.is_archived)) || null
                                            }
                                            onChange={(selected) => setData("is_archived", selected?.value ?? "")}
                                            options={archiveOptions}
                                            isClearable
                                        />
                                        <InputError message={clientErrors.is_archived || errors.is_archived}  />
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
                                    // variant="outline"
                                    // className="bg-black text-white border-0 border-b-3 border-[#9197A1] rounded-full h-12 px-6 inline-flex items-center justify-center text-center min-w-24"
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
