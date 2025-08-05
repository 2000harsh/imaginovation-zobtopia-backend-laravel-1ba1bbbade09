import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import ViewField from '@/components/ui/view-field';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tutorials',
        href: '/admin/tutorial',
    },
    {
        title: 'Tutorial Detail',
        href: '/admin/tutorial/',
    },
];

export default function View({
    tutorial,
    success,
    error,
    uid,
}: {
    tutorial?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const renderEditOptions = () => {
        return (
            <Button asChild>
                <Link href={route('admin.tutorial.edit', { id: tutorial.id })}>Edit Tutorial</Link>
            </Button>
        );
    };

    const formattedRoles = tutorial.assign_to
        .split(',')
        .map((role: string) => role.charAt(0).toUpperCase() + role.slice(1))
        .join(', ');

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Tutorial Detail" />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">{tutorial.heading}</h2>
                {renderEditOptions()}
            </div>

            <form className="space-y-6">
                <div className="p-6 bg-white border-4 border-box rounded-3xl">
                    <div className="flex justify-between items-center gap-4 mb-6">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Tutorial Information</h2>
                    </div>
                    <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl space-y-6">
                        <ViewField label="Assigned To" value={formattedRoles} />
                        <ViewField label="Heading" value={tutorial.heading} />
                        <ViewField label="Details" value={tutorial.details} />

                        {tutorial.tutorial_url && (
                            <div>
                                <label className="block text-sm font-medium text-black mb-2">Attached Video</label>
                                <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-dashed border-black">
                                    <video
                                        src={tutorial.tutorial_url_full}
                                        className="w-full rounded-3xl"
                                        controls
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}
