import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';
import Images from '@/themes';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Quotes',
        href: '/admin/quote',
    },
    {
        title: 'Quote Detail',
        href: '/admin/quote/',
    },
];

export default function View({
    quote,
    success,
    error,
    uid,
}: {
    quote?: any;
    success?:any
    error?:any
    uid?:any
}){

    const renderEditOptions = () => {
        return (
             <Button asChild>
                <Link href={route('admin.quote.edit', { id: quote.id })}  >Edit Quote</Link>
            </Button>
        )
    };


    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Quote Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Quote Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="p-6 bg-white border-4 border-box rounded-3xl">
                        <div className="flex flex-col justify-between border border-[#E0E0EB] bg-[#ffffff] p-6 rounded-3xl mb-4">
                            <div className='flex-row sm:flex flex-col w-full justify-between items-center'>
                                <div className='flex flex-col'>
                                    <span className='text-[22px] font-bold'>{quote.title}</span>
                                </div>
                                <div className='flex gap-4'>
                                    <div className='flex bg-[#F2F2F2] justify-between items-center gap-4 px-6 py-2 rounded-[50px]'><img src={Images.likes} className='w-5 h-5' /><span>{quote.thumbs_up_count} Likes</span></div>
                                    <div className='flex bg-[#F2F2F2] justify-between items-center gap-4 px-6 py-2 rounded-[50px]'><img src={Images.hearts} className='w-5 h-5' /> <span>{quote.like_count} Hearts</span></div>
                                </div>
                            </div>
                            <div className='flex mt-2'><span>{quote.description}</span></div>
                        </div>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
