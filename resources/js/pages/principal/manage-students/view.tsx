import { Button } from '@/components/ui/button';
import ViewField from '@/components/ui/view-field';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Students',
        href: '/principal/manage-student',
    },
    {
        title: 'Student Detail',
        href: '/principal/manage-student',
    },
];

export default function View({ student, success, error, uid }: { student?: any; success?: any; error?: any; uid?: any }) {
    console.log('student =>', student);
    const renderEditOptions = () => {
        return (
            <Button asChild>
                <Link href={route('principal.manage-student.edit', { id: student?.id })}> Edit Student </Link>
            </Button>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Student Detail" />
            <div className="border-box relative mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-[1.5rem] font-semibold text-black">Student Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-border mb-6 flex lg:flex-row flex-col w-full items-center gap-4 rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="lg:w-[27%] w-full flex justify-center">
                            <img src={Images.avatar} className="rounded-[24px]" />
                        </div>
                        <div className="flex w-full flex-col">
                            <div className="w-full lg:text-left text-center justify-between items-center">
                                <span className="text-[24px] leading-8 font-bold text-black">
                                    {student?.student_first_name} {student?.student_last_name}
                                </span>
                            </div>
                            <div className="mt-4 grid gap-4 md:grid-cols-3">
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="text-[1rem] leading-7 font-teachers font-medium text-black">{student?.student_id}</span>
                                    <span className="text-[0.875rem] font-teachers font-medium leading-6">Student Id</span>
                                </div>
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="text-[1rem] leading-7 font-teachers font-medium text-black">
                                        {student?.student_first_name} {student.student_last_name}
                                    </span>
                                    <span className="text-[0.875rem] font-teachers font-medium leading-6">Student Name</span>
                                </div>
                                <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                    <span className="text-[1rem] leading-7 font-teachers font-medium text-black">{student?.school?.school_name ?? ''}</span>
                                    <span className="text-[0.875rem] font-teachers font-medium leading-6">School Name</span>
                                </div>
                            </div>
                            <div className='grid md:grid-cols-1 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[1rem] leading-7 font-teachers font-medium text-black'>{student?.grade?.grade_name ?? ''}</span>
                                    <span className='text-[0.875rem] font-teachers font-medium leading-6'>Current Grade</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2 grid-cols-1">
                <div className="border-box flex w-full gap-2 rounded-3xl border-4 bg-white p-6">
                    <div className="flex w-full flex-col gap-4">
                        <span className="mb-4 text-[1.125rem] font-teachers font-semibold">Login Details</span>
                        <ViewField label="Email Address" value={student.login_email} />
                        <ViewField label="Password" value={student.decrypted_password} />
                    </div>
                </div>
                <div className="border-box flex w-full gap-2 rounded-3xl border-4 bg-white p-6">
                    <div className="flex w-full flex-col gap-4">
                        <span className="mb-4 text-[1.125rem] font-teachers font-semibold">Contact Details</span>
                        <ViewField label="Phone Number" value={student.student_phone_number} />
                        <ViewField label="Teacher Email" value={student.student_email} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
