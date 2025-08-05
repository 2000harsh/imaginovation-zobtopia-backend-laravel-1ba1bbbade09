import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'My Profile', href: `settings/profile` },
    { title: 'Edit Theme', href: '/edit-theme' },
];

export default function EditTheme({ themes }: { themes: any }) {
    const page = usePage();
    const theme = page?.props?.auth?.student?.activeTheme;
    const [selectedThemeId, setSelectedThemeId] = useState(theme?.id || 1);
    const [selectedClassName, setSelectedClassName] = useState(theme?.classes || 'from-[#D89FFE] to-[#A5D6FF]');

    console.log("selectedClassName =>", selectedClassName)
    const handleSubmit = (id: number) => {
        router.post(
            route('student.profile.change.theme'),
            { id },
            {
                onError: (errors) => {
                    console.error('Validation Errors:', errors);
                },
                onSuccess: () => {
                    setSelectedThemeId(id);
                    window.location.reload();
                },
            }
        );
    };    

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Theme" />

            <div className="mb-6 rounded-3xl bg-white p-6">
                <div className="mb-6 flex justify-center">
                    <img src={Images.themes} className="h-[46.13px] w-[158px]" />
                </div>
                <div className="grid gap-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mb-6">
                    {themes.map((theme: any) => (
                        <label
                            key={theme.id}
                            className="flex cursor-pointer flex-col items-start gap-2 rounded-xl bg-[#F9F9FB] p-4 shadow"
                        >
                            <div className={`h-40 w-full rounded-lg bg-gradient-to-b ${theme.classes}`}></div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="theme"
                                    value={theme.id}
                                    checked={selectedThemeId === theme.id}
                                    onChange={() => handleSubmit(theme.id)}
                                />
                                <span className="font-teachers font-semibold text-[1.125rem]">{theme.name}</span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
