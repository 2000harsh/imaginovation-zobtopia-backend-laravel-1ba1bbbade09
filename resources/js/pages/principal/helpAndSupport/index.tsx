import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import clsx from 'clsx';
import { act, useState } from 'react';
import FaqSection from '@/components/help-support/faqSection';
import ContactSection from '@/components/help-support/contactSection';
import TutorialsSection from '@/components/help-support/tutorialsSection';
import FeedbackSection from '@/components/help-support/feedbackSection';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Help & Support', href: '/help-support' }];

const tabs = ['FAQ’s', 'Contact', 'Tutorials/How-To Guides', 'Feedback Form'];

export default function HelpAndSupport({ success, error, uid}: { success?: any; error?: any; uid?: any;}) {
    const [activeTab, setActiveTab] = useState(0);
    const tabContent = [
        <FaqSection key="faq" />,
        <ContactSection key="contact" />,
        <TutorialsSection key="tutorials" />,
        <FeedbackSection key="feedback" />,
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Help & Support" />

            <div className="border-box relative mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-[1.125rem] font-medium text-gray-800">Help/Support</h2>
            </div>

            <div className="w-full rounded-3xl border-4 bg-white p-6">
                {/* Tab headers */}
                <div className="border-b border-gray-200 overflow-x-auto">
                    <div className='flex min-w-max sm:justify-start'>
                        {tabs.map((tab, index) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(index)}
                                className={clsx(
                                    'relative px-3 sm:px-4 py-2 text-sm sm:text-base font-medium text-[#767D89] font-teachers transition-all whitespace-nowrap',
                                    activeTab === index && 'font-semibold text-[#F17B00]',
                                )}
                            >
                                {tab}
                                {activeTab === index && (
                                    <div className="absolute bottom-0 left-1/2 h-1 w-full -translate-x-1/2 rounded-full bg-orange-600" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab content */}
                <div className="mt-4 text-gray-700">{tabContent[activeTab]}</div>
            </div>
        </AppLayout>
    );
}
