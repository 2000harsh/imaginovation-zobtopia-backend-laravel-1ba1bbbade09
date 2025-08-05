import Images from '@/themes';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';

export default function FaqSection() {
    var [faqs, setfaqs] = useState<any[]>([]);
    const { url } = usePage();
    const prefix = url.split('/')[1];
    const fetchFaqs = async () => {
        try {
            const response = await axios.get(route(prefix + '.help-support.faqs'));
            setfaqs(response.data.faqs);
        } catch (error) {
            console.error("Failed to fetch grades", error);
            setfaqs([]);
        }
    };
    useEffect(() => {
        fetchFaqs();
    }, []);
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <div className="mx-auto mt-6 space-y-4">
            {faqs?.map((faq, index) => (
                <div key={index} className={`rounded-lg border ${openIndex === index ? 'border-blue-400 bg-blue-50' : 'border-gray-300'}`}>
                    <button
                        onClick={() => toggleAccordion(index)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-gray-900"
                    >
                        <span>{faq?.question ?? ''}</span>
                        <img src={openIndex === index ? Images.ArrowUp : Images.ArrowDown} className="w-3" />
                    </button>
                    {openIndex === index && <div className="px-4 pb-4 text-sm text-gray-700 truncate">{faq?.answer ?? ''}</div>}
                </div>
            ))}
        </div>
    );
}
