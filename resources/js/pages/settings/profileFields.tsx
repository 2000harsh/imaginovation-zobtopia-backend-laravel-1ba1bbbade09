import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import InputError from '@/components/input-error';
import { usePage } from '@inertiajs/react';
import Images from '@/themes';

export default function ProfileFields({ data, setData, errors, clientErrors }: any) {
    const page = usePage();

    const url = page.url;
    const prefix = url?.split('/')[1] || '';

    const commonFields = (
        <>
            {prefix !== 'admin' ? (
                <>
                    <div className="flex flex-col gap-1">
                        <Input
                            className="pl-13 h-14 w-full rounded-full border-1 border-[#9197A1]"
                            id="first_name"
                            value={data.first_name ?? ''}
                            onChange={(e) => setData('first_name', e.target.value)}
                            placeholder="First Name"
                            readOnly={data.source !== 'Normal'}
                            icon={<img src={Images.profile} className="w-6 h-6 object-contain"/>}
                        />
                        <InputError message={clientErrors.first_name || errors.first_name} />
                    </div>

                    <div className="flex flex-col gap-1">
                        <Input
                            className="pl-13 h-14 w-full rounded-full border-1 border-[#9197A1]"
                            id="last_name"
                            value={data.last_name ?? ''}
                            onChange={(e) => setData('last_name', e.target.value)}
                            placeholder="Last Name"
                            readOnly={data.source !== 'Normal'}
                            icon={<img src={Images.profile} className="w-6 h-6 object-contain"/>}
                        />
                        <InputError message={clientErrors.last_name || errors.last_name} />
                    </div>
                </>
            ) : (
                <div className="flex flex-col gap-1">
                    <Input
                        className="pl-13 h-14 w-full rounded-full border-1 border-[#9197A1]"
                        id="name"
                        value={data.name ?? ''}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Name"
                        icon={<img src={Images.profile} className="w-6 h-6 object-contain"/>}
                    />
                    <InputError message={clientErrors.name || errors.name} />
                </div>
            )}

            {(prefix === 'admin' || prefix === 'principal') ? (
                <>
                    <div className="flex flex-col gap-1">
                        <Input
                            className="pl-13 h-14 w-full rounded-full border-1 border-[#9197A1]"
                            id="email"
                            type="email"
                            value={data.email ?? ''}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Email Address"
                            readOnly={prefix === 'principal' && data.source !== 'Normal'}
                            icon={<img src={Images.mail} />}
                        />
                        <InputError message={clientErrors.email || errors.email} className="w-6 h-6 object-contain"/>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Input
                            className="pl-13 h-14 w-full rounded-full border-1 border-[#9197A1]"
                            id="phone_number"
                            value={data.phone_number ?? ''}
                            onChange={(e) => setData('phone_number', e.target.value)}
                            placeholder="Phone Number"
                            readOnly={prefix === 'principal' && data.source !== 'Normal'}
                            icon={<img src={Images.phone} className="w-6 h-6 object-contain" />}
                        />
                        <InputError message={clientErrors.phone_number || errors.phone_number} />
                    </div>
                </>
            ) : null}


            <div className="flex flex-col gap-1">
                <Textarea
                    className="pl-13 h-25 w-full rounded-2xl border-1 border-[#9197A1]"
                    id="quote"
                    value={data.quote ?? ''}
                    onChange={(e) => setData('quote', e.target.value)}
                    placeholder="Your personal quote"
                    icon={<img src={Images.quotes} className="w-6 h-6 object-contain"/>}
                />
                <InputError message={clientErrors.quote || errors.quote} />
            </div>
        </>
    );

    const additionalFields: Record<string, JSX.Element | null> = {
        admin: null,
        principal: null,
        teacher: null,
        student: null,
    };

    return (
        <div className="space-y-4">
            {commonFields}
            {additionalFields[prefix] ?? null}
        </div>
    );
}
