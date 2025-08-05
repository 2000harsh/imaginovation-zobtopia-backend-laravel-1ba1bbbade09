import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';
import Images from '@/themes';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Teachers',
        href: '/admin/teacher',
    },
    {
        title: 'Teacher Detail',
        href: '/admin/teacher/',
    },
];

export default function View({
    teacher,
    success,
    error,
    uid,
}: {
    teacher?: any;
    success?: any
    error?: any
    uid?: any
}) {
    const renderEditOptions = () => {
        return (

            <Button asChild className='md:mt-0 mt-4 flex lg:text-left text-center'>
                <Link href={route('admin.teacher.edit', { id: teacher?.id })}> Edit Teacher </Link>
            </Button>
        )
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Teacher Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex-row sm:flex flex-col items-center justify-between gap-4">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Teacher Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-border mb-6 lg:flex-row sm:flex flex-col w-full gap-4 items-center rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="lg:w-[27%] sm:w-full flex justify-center">
                            <img src={Images.avatar} className="rounded-[24px]" />
                        </div>
                        <div className='w-full flex flex-col'>
                            <div className='w-full flex lg:justify-start justify-center items-center'>
                                <span className="text-[24px] leading-8 font-bold text-black">{teacher.teacher_first_name} {teacher.teacher_last_name}</span>
                            </div>
                            <div className='grid md:grid-cols-3 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Teacher ID</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{teacher.teacher_id}</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Teacher Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{teacher.teacher_first_name} {teacher.teacher_last_name}</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>School Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{teacher?.school?.school_name ?? ''}</span>
                                </div>
                            </div>
                            <div className='grid md:grid-cols-1 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex justify-between items-center p-6'>
                                    <span className='text-[14px] leading-6'>Current Grades</span>
                                    <span className='text-black text-[16px] leading-7'>
                                        {teacher.grades.map((c: any, index: number) => (
                                            <span
                                                key={index}
                                                className="bg-white text-[#666666] border-1 px-3 py-2 mx-1 rounded-full text-sm font-normal"
                                            >
                                                {c.grade_name}
                                            </span>
                                        ))}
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
                        <span className='text-[20px] font-bold mb-4'>Login Details</span>
                        <ViewField label="Email Address" value={teacher.login_email} />
                        <ViewField label="Password" value={teacher.decrypted_password} />
                    </div>
                </div>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6'>
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[20px] font-bold mb-4'>Contact Details</span>
                        <ViewField label="Phone Number" value={teacher.teacher_phone_number} />
                        <ViewField label="Teacher Email" value={teacher.teacher_email} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
