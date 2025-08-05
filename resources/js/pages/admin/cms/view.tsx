import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'CMS Management',
        href: '/admin/cms',
    },
    {
        title: 'CMS Detail',
        href: '/admin/cms/',
    },
];

export default function View({
    cms,
    success,
    error,
    uid,
}: {
    cms?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {

    let parsedCms = {};
    try {
        parsedCms = cms?.page_content ? JSON.parse(cms.page_content) : {};
    } catch (e) {
        console.error("Invalid JSON in cms.page_content:", e);
    }

    const renderEditOptions = () => {
        return (
            <Button asChild>
                <Link href={cms?.page_name == 'Contact Us' ? route('admin.cms.contact-us', { id: cms.id }) : route('admin.cms.edit', { id: cms.id })}>Edit CMS</Link>
            </Button>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title='CMS Detail' />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">{cms?.page_name}</h2>
                {renderEditOptions()}
            </div>

            <form className="space-y-6">
                <div className="p-6 bg-white border-4 border-box rounded-3xl">
                    <div className="flex justify-between items-center gap-4 mb-6">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">{cms?.page_name} </h2>
                    </div>
                    {cms?.page_name != 'Contact Us' ? (
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl space-y-6">
                            <div
                                className="prose max-w-none text-black"
                                dangerouslySetInnerHTML={{ __html: cms?.page_content || '' }}
                            />
                        </div>
                    ) : (
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl space-y-6">
                            <ViewField label="Mobile Number" value={parsedCms.mobile_number} />
                            <ViewField label="Question" value={parsedCms.question} />
                            <ViewField label="Answer" value={parsedCms.answer} />
                        </div>
                    )}
                </div>
            </form>
        </AppLayout>
    );
}
