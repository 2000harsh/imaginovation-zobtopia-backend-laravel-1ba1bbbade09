import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Grade Levels',
        href: '/admin/grade',
    },
    {
        title: 'Grade Detail',
        href: '/admin/grade/',
    },
];

export default function View({
    grade,
    success,
    error,
    uid,
}: {
    grade?: any;
    success?:any
    error?:any
    uid?:any
}){

    console.log('grade =>', grade)
    const renderEditOptions = () => {
        return (

             <Button asChild>
                <Link href={route('admin.grade.edit', { id: grade.id })}  >Edit Grade</Link>
            </Button>
        );
    };

    const renderReportOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" onClick={handlePrint}>
                    Print Report
                </Button>
                <Button onClick={handleDownload}>Download Report</Button>
            </div>
        );
    };

    const handleDownload = () => {
        window.open(route('admin.grade.export-report', { id: grade.id }), '_blank');
    };

    const handlePrint = () => {
        window.open(route('admin.grade.print-report', { id: grade.id }), '_blank');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Grade Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Grade { grade?.grade_name }</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="p-6 bg-white border-4 border-box rounded-3xl">
                        <div className="flex-row sm:flex flex-col justify-between items-center gap-4 mb-6">
                            <h2 className="text-2xl lg:text-left text-center font-bold tracking-tight text-gray-900">Grade Information</h2>
                            {renderReportOptions()}
                        </div>

                        <div className="grid gap-4 lg:grid-cols-4 grid-cols-2">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[14px] leading-6">School Name</span>
                                <span className="text-[16px] leading-7 font-bold text-black">
                                    { grade?.school?.school_name ?? '-'}
                                </span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[14px] leading-6">Total Students</span>
                                <span className="text-[16px] leading-7 font-bold text-black">
                                    {grade?.students?.length ?? '0'}
                                </span>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
