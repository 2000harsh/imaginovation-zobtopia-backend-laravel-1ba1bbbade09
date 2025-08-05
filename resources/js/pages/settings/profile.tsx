import { Button } from '@/components/ui/button';
import ImageUploader from '@/components/ui/imageuploader';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { Transition } from '@headlessui/react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { z } from 'zod';
import { type BreadcrumbItem } from '@/types';
import ProfileFields from '@/pages/settings/profileFields';
import { AdminFields, PrincipalFields, TeacherFields, StudentFields, } from '@/pages/settings/profileFieldBlocks';

export default function Profile({ success, error, uid, tagline }: { success?: any; error?: any; uid?: any; tagline?: any; }) {
    const page = usePage();
    const { auth } = page.props as any;

    const url = page.url;
    const prefix = url?.split('/')[1] || '';

    const currentUser =
        prefix === 'principal'
            ? auth.principal
            : prefix === 'teacher'
                ? auth.teacher
                : prefix === 'student'
                    ? auth.student
                    : auth.user;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'My Profile',
            href: `/${prefix}/settings/profile`,
        },
    ];

    const [editMode, setEditMode] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const [imageTimestamp, setImageTimestamp] = useState(Date.now());

    const { data, setData, errors, processing, recentlySuccessful } = useForm({
        first_name: currentUser?.first_name ?? '',
        last_name: currentUser?.last_name ?? '',
        name: currentUser?.name ?? '',
        email: currentUser?.email ?? '',
        phone_number: currentUser?.phone_number ?? '',
        profile_image: typeof currentUser?.profile_image === 'string' ? currentUser.profile_image : null,
        quote: currentUser?.quote ?? '',
        source: currentUser?.source ?? '',
    });

    const profileSchema = (() => {
        switch (prefix) {
            case 'admin':
                return z.object({
                    name: z.string().min(1, 'Please enter name').min(2, 'Name must be at least 2 characters').max(100, 'Name must not exceed 100 characters'),
                    email: z.string().min(1, 'Please enter email').email('Invalid email address').max(30, "Email must not exceed 30 characters"),
                    phone_number: z.string().min(1, "Please enter phone number").min(7, 'Phone number must be at least 7 digits').max(20, 'Phone number must not exceed 20 characters').regex(/^[0-9+\-() ]+$/, "Phone number contains invalid characters"),
                    quote: z.string().min(1, 'Please enter quote').max(255, 'Quote must not exceed 255 characters').optional(),
                });

            case 'principal':
                return z.object({
                    first_name: z.string().min(1, 'Please enter first name').min(2, 'First Name must be at least 2 characters').max(50, 'First Name must not exceed 50 characters'),
                    last_name: z.string().min(1, 'Please enter last name').min(2, 'Last Name must be at least 2 characters').max(50, 'Last Name must not exceed 50 characters'),
                    email: z.string().min(1, 'Email is required').email('Invalid email address').max(30, "Email must not exceed 30 characters"),
                    phone_number: z.string().min(1, "Please enter phone number").min(7, 'Phone number must be at least 7 digits').max(20, 'Phone number must not exceed 20 characters').regex(/^[0-9+\-() ]+$/, "Phone number contains invalid characters"),
                    quote: z.string().min(1, 'Please enter quote').max(255, 'Quote must not exceed 255 characters').optional(),
                });

            case 'teacher':
                return z.object({
                    first_name: z.string().min(1, 'Please enter first name').min(2, 'First Name must be at least 2 characters').max(50, 'First Name must not exceed 50 characters'),
                    last_name: z.string().min(1, 'Please enter last name').min(2, 'Last Name must be at least 2 characters').max(50, 'Last Name must not exceed 50 characters'),
                    quote: z.string().min(1, 'Please enter quote').max(255, 'Quote must not exceed 255 characters').optional(),
                });

            default:
                return z.object({}); // fallback schema if needed
        }
    })();

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            profileSchema.parse(data);
            const formData = new FormData();
            formData.append('_method', 'PATCH');
            Object.entries(data).forEach(([key, value]) => {
                if (value !== null) formData.append(key, value as string);
            });

            router.post(route(`${prefix}.profile.update`), formData, {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    setImageTimestamp(Date.now());
                    setEditMode(false);
                },
                onError: (errors) => setClientErrors(errors),
            });

        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors as Record<string, string[]>;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Profile settings" />
            <div className="space-y-6">

                {!editMode && (
                    prefix === 'student' ? (
                        <div className="border-box h-26 mb-6 flex items-center justify-between rounded-3xl border-4 bg-white p-6">
                            <div  className="flex-1 flex justify-center text-center">
                                <img src={Images.myProfile} className='w-[12.5rem] h-[2.5rem]' />
                            </div>
                            <Button onClick={() => router.visit(route('student.profile.edit.theme'))}>Edit Theme</Button>
                        </div>
                    ) : (
                        <div className="border-box h-26 mb-6 flex w-full items-center justify-between overflow-hidden rounded-3xl border-4 bg-white p-6">
                    <span className="text-xl leading-8 font-semibold text-black">{editMode ? 'Edit Profile' : 'My Profile'}</span>
                            <Button onClick={() => setEditMode(true)}>Edit Profile</Button>
                </div>
                    )
                )}

                <div>
                    {!editMode && (
                    prefix === 'student' ? (
                        <div className='w-full flex lg:flex-row flex-col justify-between gap-6'>
                            <div className='w-full bg-white flex flex-col justify-center items-center p-8 border-4 rounded-3xl'>
                                <img src={currentUser.profile_image ?? Images.studentAvatar} className='w-100' />
                            <Button className="mt-4 w-full" onClick={() => router.visit(route('student.profile.edit.avatar'))}>
                                Edit Avtar
                            </Button>
                            </div>
                            <div className='relative w-full bg-white p-8 border-4 rounded-3xl'>
                                <div className='absolute top-0 right-10 bg-black text-white rounded-br-[10px] text-[16px] rounded-bl-[10px] font-teachers font-medium p-4'>Student Id: {currentUser.student_id}</div>
                                <div className='flex flex-col mt-8'>
                                    <span className="text-[24px] font-bold text-[#1481DC] ...">{auth?.full_name ?? ''}</span>
                                    {tagline && (
                                        <p className="text-[1rem] font-teachers font-medium text-[#464B53] ...">"{tagline?.text ?? ''}"</p>
                                    ) }
                                </div>
                                <StudentFields data={currentUser} />
                            </div>
                        </div>
                    ) : (
                        ''
                    )
                )}
                </div>

                {!editMode && ( 
                    prefix !== 'student' ? (
                    <div className="border-border mb-6 flex justify-between w-full rounded-3xl border-4 border-b-3 bg-white p-6 text-neutral-500 gap-6">
                        <div className="w-75 h-75">
                            <img
                                src={currentUser?.profile_image ? `${currentUser?.profile_image}?t=${imageTimestamp}` : Images.commonAvtarSquare}
                                className="w-full h-full rounded-3xl object-cover"
                                alt="Profile"
                            />                    
                        </div>
                        <div className="flex-1">
                          {prefix === 'admin' && <span className="text-2xl text-heading font-sans font-bold mb-1 block ...">{auth?.full_name ?? ''}</span> }  
                          {prefix === 'teacher' && <span className="text-2xl text-heading font-sans font-bold mb-1 block ...">{auth?.full_name ?? ''}</span> }  
                          {prefix === 'principal' && <span className="text-2xl text-heading font-sans font-bold mb-1 block ...">{auth?.full_name ?? ''}</span> }  
                            <p className="text-[16px] ...">{currentUser?.quote ?? ''}</p>
                            <div className="flex">
                                {prefix === 'student' && <StudentFields data={currentUser} />}
                                {prefix === 'teacher' && <TeacherFields data={currentUser} />}
                                {prefix === 'principal' && <PrincipalFields data={currentUser} />}
                                {prefix === 'admin' && <AdminFields data={currentUser} />}
                            </div>
                        </div>
                    </div> ) : ('')
                )}

                {editMode && (
                    <div className="border-border mb-6 flex justify-between w-full rounded-3xl border-4 border-b-3 bg-white p-6 text-neutral-500 gap-6">                    
                        <ImageUploader
                            onFileChange={(file) => {
                                setImageFile(file);
                                setData('profile_image', file);
                            }}
                            error={clientErrors.profile_image || errors.profile_image}
                            initialImage={typeof data.profile_image === 'string' ? data.profile_image : Images.commonAvtarSquare}
                        />                    
                        <form onSubmit={submit} className="w-full space-y-4">
                            <ProfileFields
                                data={data}
                                setData={setData}
                                errors={errors}
                                clientErrors={clientErrors}
                            />
                            <div className="flex items-center gap-4">
                                <Button className="px-12" disabled={processing}>Save</Button>
                                <Transition
                                    show={recentlySuccessful}
                                    enter="transition ease-in-out"
                                    enterFrom="opacity-0"
                                    leave="transition ease-in-out"
                                    leaveTo="opacity-0"
                                >
                                    <p className="text-sm text-neutral-600">Saved</p>
                                </Transition>
                                <Button className="px-10" variant="secondary" onClick={() => setEditMode(false)}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
