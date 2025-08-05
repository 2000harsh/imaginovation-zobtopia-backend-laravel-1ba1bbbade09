import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';
import Images from '@/themes';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Students',
        href: '/admin/student',
    },
    {
        title: 'Student Detail',
        href: '/admin/student/',
    },
];

export default function View({
    student,
    success,
    error,
    uid,
}: {
    student?: any;
    success?: any
    error?: any
    uid?: any
}) {
    const renderEditOptions = () => {
        return (
            <Button asChild className='md:mt-0 mt-4 flex lg:text-left text-center'>
                <Link href={route('admin.student.edit', { id: student?.id })}> Edit Student </Link>
            </Button>
        )
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Student Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex-row sm:flex flex-col items-center justify-between gap-4">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Student Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-border mb-6 lg:flex-row sm:flex flex-col w-full gap-4 items-center rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="lg:w-[27%] sm:w-full flex justify-center">
                            <img src={student?.profile_image_url ?? Images.studentAvatar} className="rounded-[24px]" />
                        </div>
                        <div className='w-full flex flex-col'>
                            <div className='w-full flex lg:justify-start justify-center items-center'>
                                <span className="text-[24px]  leading-8 font-bold text-black">{student?.student_first_name} {student?.student_last_name}</span>
                            </div>
                            <div className='grid md:grid-cols-3 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Student ID</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{student?.student_id}</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Student Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{student?.student_first_name} {student.student_last_name}</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>School Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{student?.school?.school_name ?? ''}</span>
                                </div>
                            </div>
                            <div className='grid md:grid-cols-1 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex justify-between items-center p-6'>
                                    <span className='text-[14px] leading-6'>Current Grades</span>
                                    <span className='text-black text-[16px] leading-7'>
                                        <span className="bg-white text-[#666666] border-1 px-3 py-2 mx-1 rounded-full text-sm font-normal">
                                            {student?.grade?.grade_name ?? ''}
                                        </span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div className='grid lg:grid-cols-2 sm:grid-cols-1 gap-6 mt-6'>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6' >
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-xl font-bold mb-4'>Login Details</span>
                        <ViewField label="Email Address" value={student.login_email} />
                        <ViewField label="Password" value={student.decrypted_password} />
                    </div>
                </div>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6'>
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-xl font-bold mb-4'>Parent Details</span>
                        <div class="grid grid-flow-col grid-rows-2 gap-4">
                            <ViewField label="First Name" value={student.parent_first_name} />
                            <ViewField label="Last Name" value={student.parent_last_name} />
                            <ViewField label="Email" value={student.parent_email} />
                            <ViewField label="Phone Number" value={student.parent_phone_number} />
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
