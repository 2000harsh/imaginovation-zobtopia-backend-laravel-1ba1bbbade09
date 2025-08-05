import SelectTeacher from '@/components/message/selectTeacher';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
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
    teacher_ids: z.array(z.number()).min(1, 'Select at least one teacher'),
});

export default function SendMessage({ success, error, uid, options }: any) {
    const page = usePage();
    const prefix = page.url.split('/')[1] || '';
    const { errors } = page.props as { errors: Record<string, string> };

    const [emoji, setSelectedEmoji] = useState(Images.Message1);
    const [message, setMessage] = useState('');
    const [teacher_ids, setSelectedTeacherIds] = useState<number[]>([]);
    const [selectedTeachers, setSelectedTeachers] = useState<any[]>([]);
    const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
    const [resetTeachers, setResetTeachers] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = schema.safeParse({
            emoji,
            message,
            teacher_ids,
        });

        if (!result.success) {
            setClientErrors(result.error.flatten().fieldErrors);
            return;
        }

        setClientErrors({});
        const dynamicRoute = `${prefix}.store-message`;

        router.post(
            route(dynamicRoute),
            {
                emoji: emoji,
                message,
                teacher_ids: teacher_ids,
                message_type: 'Message',
            },
            {
                onSuccess: () => {
                    setSelectedEmoji(Images.Message1);
                    setMessage('');
                    setSelectedTeacherIds([]);
                    setSelectedTeachers([]);
                    setResetTeachers(true);
                },
            },
        );
    };

    const breadcrumbs: BreadcrumbItem[] = [{ title: 'Send Message', href: `/${prefix}/send-message` }];

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Send Message" />

            <form className="w-full rounded-3xl border-4 bg-white p-4" onSubmit={handleSubmit}>
                <span className="text-[1.375rem] font-medium">Send Message</span>
                <div className="my-4 border-2" />

                {/* Emoji Selection */}
                <div className="mb-4">
                    <span className='text-[1.25rem] font-medium'>Select Emoji</span>
                    <div className="mt-4 grid md:grid-cols-7 grid-cols-2 gap-6">
                        {emojis.map((item) => (
                            <label
                                key={item.id}
                                className={`relative cursor-pointer rounded-lg border-2 p-4 ${
                                    emoji === item.emoji ? 'border-[#57AAF0]' : 'border-gray-300'
                                }`}
                            >
                                <img src={item.emoji} className="h-24 w-24" />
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
                        <p className="mt-2 text-sm text-red-500">{clientErrors.selectedEmoji?.[0] || errors.emoji_url}</p>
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
                        <p className="mt-2 text-sm text-red-500">{clientErrors.message?.[0] || errors.message}</p>
                    )}
                </div>

                {/* Teacher Select */}
                <div className="mt-6">
                    {(clientErrors.selectedTeacherIds?.[0] || errors.teacher_ids) && (
                        <p className="mt-2 text-sm text-red-500">{clientErrors.selectedTeacherIds?.[0] || errors.teacher_ids}</p>
                    )}
                    <SelectTeacher
                        onSelectionChange={(ids, fullList) => {
                            setSelectedTeacherIds(ids);
                            setSelectedTeachers(fullList);
                        }}
                        options={options}
                        reset={resetTeachers}
                        from="send-message"
                    />
                </div>

                <div className="my-6 flex justify-end gap-4">
                    <Button variant="secondary" type="button">
                        Cancel
                    </Button>
                    <Button type="submit">Send Message</Button>
                </div>
            </form>
        </AppLayout>
    );
}
