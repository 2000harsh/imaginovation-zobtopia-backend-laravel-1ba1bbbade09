import { usePage, Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import SelectStudent from '@/components/message/selectStudent';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { z } from 'zod';

const emojis = [
    { id: 'default', emoji: Images.Message1 },
    { id: 'second', emoji: Images.Message2 },
    { id: 'third', emoji: Images.Message3 },
    { id: 'fourth', emoji: Images.Message4 },
    { id: 'fifth', emoji: Images.Message5 },
];

const schema = z.object({
    emoji: z.string({ message: 'Select any one emoji' }),
    message: z.string().min(1, 'Message is required'),
    student_ids: z.array(z.number()).min(1, 'Select at least one student'),
});

export default function SendMessage({ success, error, uid, options, }: any) {
    const page = usePage();
    const prefix = page.url.split('/')[1] || '';
    const { errors } = page.props as { errors: Record<string, string> };

    const [emoji, setSelectedEmoji] = useState(Images.Message1);
    const [message, setMessage] = useState('');
    const [student_ids, setSelectedStudentIds] = useState<number[]>([]);
    const [selectedStudents, setSelectedStudents] = useState<any[]>([]);
    const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
    const [resetStudents, setResetStudents] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = schema.safeParse({
            emoji,
            message,
            student_ids,
        });

        if (!result.success) {
            setClientErrors(result.error.flatten().fieldErrors);
            return;
        }

        setClientErrors({});
        const dynamicRoute = `${prefix}.store-message`;

        router.post(route(dynamicRoute), {
            emoji: emoji,
            message,
            student_ids: student_ids,
            message_type: 'Message'
        }, {
            onSuccess: () => {
                setSelectedEmoji(Images.Message1);
                setMessage('');
                setSelectedStudentIds([]);
                setSelectedStudents([]);
                setResetStudents(true);
            }
        });
    };

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Send Message', href: `/${prefix}/send-message` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Send Message" />

            <form className="bg-white w-full border-4 rounded-3xl p-4" onSubmit={handleSubmit}>
                <span className="text-[1.375rem] font-medium">Send Message</span>
                <div className="my-4 border-2" />

                {/* Emoji Selection */}
                <div className="mb-4">
                    <span className='font-medium text-[1.25rem]'>Select Emoji</span>
                    <div className="w-full grid md:grid-cols-7 grid-cols-2 gap-6 mt-4">
                        {emojis.map((item) => (
                            <label
                                key={item.id}
                                className={`relative border-2 rounded-lg p-4 cursor-pointer ${emoji === item.emoji ? 'border-[#57AAF0]' : 'border-gray-300'
                                    }`}
                            >
                                <img src={item.emoji} className="w-24 h-24" />
                                <input
                                    type="radio"
                                    name="emoji"
                                    className="absolute top-2 left-2"
                                    checked={emoji === item.emoji}
                                    onChange={() => setSelectedEmoji(item.emoji)}
                                />
                            </label>
                        ))}
                    </div>
                    {(clientErrors.selectedEmoji?.[0] || errors.emoji_url) && (
                        <p className="text-red-500 text-sm mt-2">
                            {clientErrors.selectedEmoji?.[0] || errors.emoji_url}
                        </p>
                    )}
                </div>

                {/* Custom Message */}
                <div className="mt-4">
                    <Textarea
                        icon={<img src={Images.quotes} />}
                        placeholder="Write Your Own Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className='font-teachers'
                    />
                    {(clientErrors.message?.[0] || errors.message) && (
                        <p className="text-red-500 text-sm mt-2">
                            {clientErrors.message?.[0] || errors.message}
                        </p>
                    )}
                </div>

                {/* Student Select */}
                <div className="mt-6">
                    {(clientErrors.selectedStudentIds?.[0] || errors.student_ids) && (
                        <p className="text-red-500 text-sm mt-2">
                            {clientErrors.selectedStudentIds?.[0] || errors.student_ids}
                        </p>
                    )}
                    <SelectStudent
                        onSelectionChange={(ids: number[], fullList: any[]) => {
                            setSelectedStudentIds(ids);
                            setSelectedStudents(fullList);
                        }}
                        options={options}
                        reset={resetStudents}
                        from="send-message"
                    />
                </div>

                <div className="flex justify-end gap-4 my-6">
                    <Button variant="secondary" type="button">
                        Cancel
                    </Button>
                    <Button type="submit">Send Message</Button>
                </div>
            </form>
        </AppLayout>
    );
}
