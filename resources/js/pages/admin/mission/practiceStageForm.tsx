import { useForm, router } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import ImageUploader2 from '@/components/ui/imageUploader2';
import { z } from "zod";
interface StageDetails {
    mission?: any;
    practiceMission?: any;
    onSuccess?: () => void;
}
export default function PracticeStageForm({
    mission,
    practiceMission,
    onSuccess
}: StageDetails) {

    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const [imageFile, setImageFile] = useState<File | null>(null);
    const { data, setData, patch, errors, post } =
        useForm<Required<{
            mission_id: number;
            mission_name: string;
            image: string | File | null;
        }>>({
            mission_id: mission?.id ?? practiceMission?.mission_id,
            mission_name: practiceMission?.mission_name ?? '',
            image: practiceMission?.image ?? '',
        });

    const isEditMode = !!practiceMission?.id;
    const missionSchema = z.object({
        mission_name: z
            .string()
            .min(1, 'Mission name is required')
            .max(100, 'Mission name must be at most 100 characters'),
        image: z
            .any()
            .refine((val) => {
                if (!isEditMode) return val instanceof File;
                return true;
            }, { message: 'Image is required' })
            .refine((val) => {
                if (val instanceof File) return ['image/jpeg', 'image/png', 'image/webp'].includes(val.type);
                return true;
            }, { message: 'Only JPG, PNG, or WEBP allowed' })
            .refine((val) => {
                if (val instanceof File) return val.size <= 10 * 1024 * 1024;
                return true;
            }, { message: 'Image must be under 10MB' }),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            missionSchema.parse(data);
            const formData = new FormData();
            if (practiceMission?.id) {
                formData.append('_method', 'PATCH');
            } else {
                formData.append('_method', 'POST');
            }
            Object.entries(data).forEach(([key, value]) => {
                if (value !== null) formData.append(key, value as string);
            });
            practiceMission?.id
                ? router.post(route('admin.mission.update-practice', { id: practiceMission?.id }), formData, {
                    preserveScroll: true,
                    forceFormData: true,
                    onSuccess: () => {
                        onSuccess?.();
                    },
                })
                : router.post(route('admin.mission.store-practice'), formData, {
                    preserveScroll: true,
                    forceFormData: true,
                    onSuccess: () => {
                        onSuccess?.();
                    },
                })

        } catch (err: any) {
            console.log(err)
            const formattedErrors = err.flatten().fieldErrors;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    return (
        <div>
            <form id="practice-form" onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    {/* Mission Name */}
                    <div>
                        <Label className='pl-2' htmlFor="mission_name">Practice Mission Name</Label>
                        <Input
                            id="mission_name"
                            type="text"
                            value={data.mission_name}
                            onChange={(e) => {
                                setData('mission_name', e.target.value);
                            }}
                            placeholder="Enter Mission Name"
                            autoComplete='off'
                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                        />
                        <InputError message={clientErrors.mission_name || errors.mission_name} />
                    </div>


                    {/* Upload Image */}
                    <div>
                        <Label className='pl-2' htmlFor="image">Upload Image</Label>
                        <ImageUploader2
                            onFileChange={(file) => {
                                setImageFile(file);
                                setData('image', file);
                            }}
                            error={clientErrors.image || errors.image}
                            initialImage={typeof data.image === 'string' ? data.image : null}
                        />
                        {/* <InputError message={clientErrors.image || errors.image} /> */}
                    </div>
                </div>
            </form>
        </div>
    )
}
