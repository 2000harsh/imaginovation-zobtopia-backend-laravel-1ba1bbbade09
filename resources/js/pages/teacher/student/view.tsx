import { Head, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import Images from '@/themes';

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
    const page = usePage();
    const from = page.props.from || page.url.split('from=')[1] || '';

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Student Detail',
            href: '/teacher/student/',
        },
    ];

    if (from === 'send-message') {
        breadcrumbs.unshift({
            title: 'Send Message',
            href: '/teacher/send-message',
        });
    } else if (from === 'send-praise') {
        breadcrumbs.unshift({
            title: 'Send Praise',
            href: '/teacher/send-praise',
        });
    } else if (from === 'send-encouragement') {
        breadcrumbs.unshift({
            title: 'Send Encouragement',
            href: '/teacher/send-encouragement',
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Student Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-[1.5rem] font-semibold text-[#000000]">Student Detail</h2>
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-border mb-6 flex lg:flex-row flex-col w-full gap-4 items-center rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="w-[27%]">
                            <img src={Images.avatar} className="rounded-[24px]" />
                        </div>
                        <div className='w-full flex flex-col'>
                            <div className='w-full flex justify-between items-center'>
                                <span className="text-[24px] leading-8 font-bold text-black">{student?.student_first_name} {student?.student_last_name}</span>
                            </div>
                            <div className='grid lg:grid-cols-3 grid-cols-1 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-black text-[1rem] leading-7 font-teachers font-medium'>{student?.student_id}</span>
                                    <span className='text-[0.875rem] leading-6 font-teachers font-medium'>Student Id</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-black text-[1rem] leading-7 font-teachers font-medium'>{student?.student_first_name} {student.student_last_name}</span>
                                    <span className='text-[0.875rem] leading-6 font-teachers font-medium'>Student Name</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-black text-[1rem] leading-7 font-teachers font-medium'>{student?.school?.school_name ?? ''}</span>
                                    <span className='text-[0.875rem] leading-6 font-teachers font-medium'>School Name</span>
                                </div>
                            </div>
                            <div className='grid md:grid-cols-1 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex justify-between items-center p-6'>
                                    <span className='text-[0.875rem] leading-7 font-teachers font-medium'>Current Grade</span>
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
            <div className='grid lg:grid-cols-2 md:grid-cols-1 grid-cols-1 gap-6 mt-6'>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6' >
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[1.125rem] font-semibold mb-4 font-teachers'>Login Details</span>
                        <ViewField label="Email Address" value={student?.login_email} />
                        <ViewField label="Password" value={student?.decrypted_password} />
                    </div>
                </div>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6'>
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[1.125rem] font-semibold mb-4 font-teachers'>Contact Details</span>
                        <ViewField label="Phone Number" value={student?.student_phone_number} />
                        <ViewField label="Student Email" value={student?.student_email} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
