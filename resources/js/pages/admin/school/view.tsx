import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Schools',
        href: '/admin/school',
    },
    {
        title: 'School Detail',
        href: '/admin/school/',
    },
];

export default function View({
    school,
    success,
    error,
    uid,
    studentCount,
    teacherCount,
    schoolPerformance,
}: {
    school?: any;
    success?:any;
    error?:any;
    uid?:any;
    studentCount?: number;
    teacherCount?: number;
    schoolPerformance?: any;
}){
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const renderEditOptions = () => {
        return (
             <Button asChild className='flex lg:justify-left justify-center md:mt-0 mt-4'>
                <Link href={route('admin.school.edit', { id: school.id })} >Edit School</Link>
            </Button>
        )
    };

    const renderReportOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" onClick={handlePrint}>
                    Print Report
                </Button>
                <Button onClick={handleDownload}>
                    Download Report
                </Button>
            </div>
        )
    };

    const handleDownload = () => {
        window.open(route('admin.school.export-report', { id: school.id }), '_blank');
    };

    const handlePrint = () => {
        window.open(route('admin.school.print-report', { id: school.id }), '_blank');
    };


    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="School Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex-row sm:flex flex-col items-center justify-between gap-4">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">{school.school_name}</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="p-6 bg-white border-4 border-box rounded-3xl">
                        <div className="flex-row sm:flex flex-col justify-between items-center gap-4 mb-6">
                            <h2 className="text-2xl lg:text-left text-center font-bold tracking-tight text-gray-900">School Information</h2>
                            {renderReportOptions()}
                        </div>
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ViewField label="School ID" value={school.school_id} />
                                <ViewField label="School Name" value={school.school_name} />
                                <ViewField label="School Email" value={school.school_email} />
                                <ViewField label="Phone Number" value={school.phone_number} />
                                <ViewField label="School Domain" value={school.school_domain} />
                                <ViewField label="Contract end date" value={formatDate(school.contract_end_date)} />
                                <ViewField label="Status" value={school.is_active ? "Active" : "In-active"} />
                                <ViewField label="Archived" value={school.is_archived ? "Yes" : "No"} />
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div className='grid md:grid-cols-2 gap-6 mt-6'>
                <div className='bg-white w-full flex gap-2 border-4 border-box rounded-3xl p-6' >
                    <div className='flex flex-col gap-4 w-full'>
                        <span className='text-[20px] font-bold mb-4'>School Detail</span>
                        <div className='grid md:grid-cols-3 mt-4 gap-4'>
                            <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                <span className='text-[14px] leading-6'>Total Students</span>
                                <span className='text-black text-[16px] leading-7 font-bold'>{studentCount ?? 0}</span>                                    
                            </div>
                            <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                <span className='text-[14px] leading-6'>Total Teachers</span>
                                <span className='text-black text-[16px] leading-7 font-bold'>{teacherCount ?? 0}</span>
                            </div>
                            <div className='bg-[#F0F0F5] rounded-[24px] border-[2px] flex flex-col justify-between items-center p-4'>
                                <span className='text-[14px] leading-6'>School Average</span>
                                <span className='text-black text-[16px] leading-7 font-bold'>{schoolPerformance}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
