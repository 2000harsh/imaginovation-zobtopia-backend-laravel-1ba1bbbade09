import Images from '@/themes';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';

type Contact = {
    id: number;
    name: string;
    mobile_number: string;
};

export default function ContactSection() {
    const [contacts, setContacts] = useState<Contact[]>([]);

    const { url } = usePage();
    const prefix = url.split('/')[1];

    const fetchContacts = async () => {
        try {
            const response = await axios.get(route(prefix + '.help-support.contacts'));
            setContacts(response.data.contacts);
        } catch (error) {
            console.error("Failed to fetch contacts", error);
            setContacts([]);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const callSupport = contacts[0]?.mobile_number ?? '0123 456 7890';

    return (
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
            {/* Email Support */}
            <div className="flex w-full items-center gap-4 rounded-xl border-2 border-[#1481dc] bg-[#eaf4fc] p-4">
                <img src={Images.PrincipalMail} />
                <div className="flex flex-col">
                    <span className="font-bold text-[#4C97FF]">Email Support</span>
                    <span className="text-black">support@zobtopia.com</span>
                </div>
            </div>

            {/* Call Support */}
            <div className="flex w-full items-center gap-4 rounded-xl border-2 border-[#1481dc] bg-[#eaf4fc] p-4">
                <img src={Images.PrincipalPhone} />
                <div className="flex flex-col">
                    <span className="font-bold text-[#4C97FF]">Call Support</span>
                    <span className="text-black">{callSupport}</span>
                </div>
            </div>
        </div>
    );
}
