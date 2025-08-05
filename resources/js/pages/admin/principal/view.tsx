import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';
import Images from '@/themes';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Principals',
        href: '/admin/principal',
    },
    {
        title: 'Principal Detail',
        href: '/admin/principal/',
    },
];

export default function View({
    principal,
    success,
    error,
    uid,
}: {
    principal?: any;
    success?: any
    error?: any
    uid?: any
}) {
    const renderEditOptions = () => {
        return (
            <Button asChild>
            <Link href={route('admin.principal.edit', { id: principal.id })}  >Edit Principal</Link>
            </Button>
        )
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Principal Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Principal Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-border mb-6 flex w-full gap-4 items-center rounded-3xl border-4 border-b-3 bg-white p-4 text-neutral-500">
                        <div className="w-[27%]">
                            <img src={Images.avatar} className="rounded-[24px]" />
                        </div>
                        <div className='w-full flex flex-col'>
                            <div className='w-full flex justify-between items-center'>
                                <span className="text-[24px] leading-8 font-bold text-black">{principal.principal_first_name} {principal.principal_last_name}</span>
                            </div>
                            <div className='grid md:grid-cols-3 mt-4 gap-4'>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Principal ID</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{principal.principal_id}</span>                                    
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>Principal Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{principal.principal_first_name} {principal.principal_last_name}</span>
                                </div>
                                <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                    <span className='text-[14px] leading-6'>School Name</span>
                                    <span className='text-black text-[16px] leading-7 font-bold'>{principal.school ? principal.school.school_name : ''}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div className='grid md:grid-cols-2 gap-6 mt-6'>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6' >
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[20px] font-bold mb-4'>Login Details</span>
                        <ViewField label="Email Address" value={principal?.login_email} />
                        <ViewField label="Password" value={principal?.decrypted_password} />
                    </div>
                </div>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6'>
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[20px] font-bold mb-4'>Contact Details</span>
                        <ViewField label="Phone Number" value={principal?.principal_phone_number} />
                        <ViewField label="Principal Email" value={principal?.principal_email} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
