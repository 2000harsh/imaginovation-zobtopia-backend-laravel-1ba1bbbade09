import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Standards',
        href: '/admin/standard',
    },
    {
        title: 'Standard Detail',
        href: '/admin/standard/',
    },
];

export default function View({
    standard,
    success,
    error,
    uid,
}: {
    standard?: any;
    success?:any
    error?:any
    uid?:any
}){
    const renderEditOptions = () => {
        return (

             <Button asChild>
                <Link href={route('admin.standard.edit', { id: standard.id })}  >Edit Standard</Link>
            </Button>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Standard Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Standard Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="p-6 bg-white border-4 border-box rounded-3xl">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">
                                    { standard?.name ?? '-'}
                                </span>
                                <span className="text-[14px] leading-6">Standard Name</span>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
