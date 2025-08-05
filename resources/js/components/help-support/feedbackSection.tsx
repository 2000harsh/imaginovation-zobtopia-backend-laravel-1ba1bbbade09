import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Images from '@/themes';
import { useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';

export default function FeedbackSection() {
    const page = usePage();
    const { auth } = page.props as any;

    const url = page.url;
    const prefix = url?.split('/')[1] || '';

     const currentUser =
        prefix === 'principal' ? auth.principal : prefix === 'teacher' ? auth.teacher : prefix === 'student' ? auth.student : auth.user;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth?.full_name,
        email: currentUser?.email,
        message: '',
    });

    const [clientErrors, setClientErrors] = useState({
        name: '',
        email: '',
        message: '',
    });

    const validate = () => {
        const newErrors = { name: '', email: '', message: '' };
        let isValid = true;

        if (!data.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        }

        if (!data.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = 'Email is invalid';
            isValid = false;
        }

        if (!data.message.trim()) {
            newErrors.message = 'Message is required';
            isValid = false;
        }

        setClientErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        post(route(prefix + '.help-support.store-feedback'), {
            onSuccess: () => reset(), // Reset form on success
            onError: () => console.error('Validation failed'),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6">
            <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                <Input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    icon={<img src={Images.mail} />}
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    className="h-[46px] rounded-[96px] border-[#9197A1]"
                    disabled={true}
                />
                <InputError message={clientErrors.name || errors.name} />
                <Input
                    id="email"
                    type="email"
                    placeholder="Email Address"
                    icon={<img src={Images.email} />}
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    className="h-[46px] rounded-[96px] border-[#9197A1]"
                    disabled={true}
                />
                <InputError message={clientErrors.email || errors.email} />
            </div>

            <div className="mt-4">
                <Textarea
                    id="message"
                    icon={<img src={Images.quotes} />}
                    placeholder="Message"
                    value={data.message}
                    onChange={(e) => setData('message', e.target.value)}
                    className="h-[106px] w-full rounded-[16px] border-[#9197A1]"
                />
                <InputError message={clientErrors.message || errors.message} />
            </div>

            {/* Optional: show error messages */}
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}

            <Button type="submit" className="mt-4" disabled={processing}>
                {processing ? 'Submitting...' : 'Submit Feedback'}
            </Button>
        </form>
    );
}
