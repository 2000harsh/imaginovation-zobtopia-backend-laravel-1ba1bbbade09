import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'FAQ Management',
        href: '/admin/faq',
    },
    {
        title: 'FAQ Detail',
        href: '/admin/faq/',
    },
];

export default function View({
    faq,
    success,
    error,
    uid,
}: {
    faq?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const renderEditOptions = () => {
        return (
            <Button asChild>
                <Link href={route('admin.faq.edit', { id: faq.id })}>Edit FAQ</Link>
            </Button>
        );
    };

    const formattedRoles = faq?.assign_to
        .split(',')
        .map((role: string) => role.charAt(0).toUpperCase() + role.slice(1))
        .join(', ');

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="FAQ Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">FAQ Detail</h2>
                {renderEditOptions()}
            </div>

            <form className="space-y-6">
                <div className="p-6 bg-white border-4 border-box rounded-3xl">
                    <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl space-y-6">
                        <ViewField label="Assigned To" value={formattedRoles} />
                        <ViewField label="Question" value={faq?.question} />
                        <ViewField label="Answer" value={faq?.answer} />
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}
