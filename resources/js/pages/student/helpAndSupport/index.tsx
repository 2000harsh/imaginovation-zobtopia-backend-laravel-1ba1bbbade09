import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import clsx from 'clsx';
import { useState } from 'react';
import TutorialsSection from '@/components/help-support/tutorialsSection';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Help & Support', href: '/help-support' }];

const tabs = ['Tutorials/How-To Guides'];

export default function HelpAndSupport({ success, error, uid}: { success?: any; error?: any; uid?: any;}) {
    const [activeTab, setActiveTab] = useState(0);
    const tabContent = [
        <TutorialsSection key="tutorials" />,
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Help & Support" />

            <div className="border-box relative mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">Help/Support</h2>
            </div>

            <div className="w-full rounded-3xl border-4 bg-white p-6">
                {/* Tab headers */}
                <div className="flex border-b border-gray-200">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(index)}
                            className={clsx(
                                'relative px-4 py-2 text-sm font-medium text-gray-600 transition-all',
                                activeTab === index && 'font-semibold text-orange-600',
                            )}
                        >
                            {tab}
                            {activeTab === index && (
                                <div className="absolute bottom-0 left-1/2 h-1 w-full -translate-x-1/2 rounded-full bg-orange-600" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab content */}
                <div className="mt-4 text-gray-700">{tabContent[activeTab]}</div>
            </div>
        </AppLayout>
    );
}
