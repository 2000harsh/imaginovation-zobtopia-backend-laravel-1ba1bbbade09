import { useForm, router } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import ImageUploader2 from '@/components/ui/imageUploader2';
import { z } from "zod";
import Select2 from '@/components/ui/select2';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';

interface StageDetails {
    mission?: any;
    stageId?: number;
    grades?: any;
    onSuccess?: () => void;
}
export default function MissionForm({
    mission,
    stageId,
    grades,
    onSuccess
}: StageDetails) {
    console.log('mission', mission)
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const { data, setData, errors } =
        useForm<Required<{
            mission_name: string;
            mission_description: string;
            difficulty_level: string;
            grade_id: number;
            image: string | File | null;
            stage_id: number;
            is_champion: boolean
        }>>({
            mission_name: mission?.mission_name ?? '',
            mission_description: mission?.mission_description ?? '',
            difficulty_level: mission?.difficulty_level ?? '',
            grade_id: mission?.grade_id ?? '',
            image: mission?.image_path ?? '',
            stage_id: stageId,
            is_champion: mission?.is_champion == '1' ? true : false
        });

    const selectedGradeId = mission?.grade_id;
    const selectedGradeName = mission?.grade?.grade_name;

    const allActiveGrades = grades ?? [];

    // Check if selected grade is already included
    const isSelectedGradeIncluded = allActiveGrades.some(
        (grade: any) => grade.id === selectedGradeId
    );

    // If missing, construct selected grade object
    const selectedGradeObject = !isSelectedGradeIncluded && selectedGradeId && selectedGradeName
    ? { id: selectedGradeId, grade_name: selectedGradeName }
    : null;

    // Merge selected grade if needed
    const combinedGrades = selectedGradeObject
        ? [...allActiveGrades, selectedGradeObject]
        : allActiveGrades;

    // Map to dropdown options
    const gradeOptions = combinedGrades.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    }));

    const difficultyLevelOptions = [
        { value: "easy", label: "Easy" },
        { value: "medium", label: "Medium" },
        { value: "hard", label: "Hard" },
    ];

    const isEditMode = !!mission?.id;
    const missionSchema = z.object({
        mission_name: z
            .string()
            .min(1, 'Mission name must be at least 1 character')
            .max(100, 'Mission name must be at most 100 characters'),

        mission_description: z
            .string()
            .min(5, 'Mission description must be at least 5 characters')
            .max(100, 'Mission description must be at most 100 characters'),

        difficulty_level: z
            .string()
            .min(1, 'Difficulty level is required'),

        grade_id: z
            .number()
            .min(1, 'Grade is required'),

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
        stage_id: z
            .number({ invalid_type_error: 'Stage is required' }),
        is_champion: z.union([z.boolean(), z.number()]).transform((val) => Boolean(val)).optional()
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            missionSchema.parse(data);
            const formData = new FormData();
            if (mission?.id) {
                formData.append('_method', 'PATCH');
            } else {
                formData.append('_method', 'POST');
            }
            Object.entries(data).forEach(([key, value]) => {
                if (value === null || value === undefined) return;

                if (typeof value === 'boolean') {
                    formData.append(key, value ? '1' : '0'); // ✅ convert boolean to '1' or '0'
                } else if (typeof value === 'number') {
                    formData.append(key, value.toString()); // ✅ convert number to string
                } else if (value instanceof File) {
                    formData.append(key, value); // ✅ keep File as-is
                } else {
                    formData.append(key, value); // ✅ strings or existing image path
                }
            });
            mission?.id
                ? router.post(route('admin.mission.update-mission', { id: mission?.id }), formData, {
                    preserveScroll: true,
                    forceFormData: true,
                    onSuccess: () => {
                        onSuccess?.();
                    },
                })
                : router.post(route('admin.mission.store-mission'), formData, {
                    preserveScroll: true,
                    forceFormData: true,
                    onSuccess: () => {
                        onSuccess?.();
                    },
                })

        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors;
            console.log('formattedErrors', formattedErrors)
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
            console.log('newErrors', newErrors)
        }
    };

    return (
        <div className='lg:max-h-95 max-h-60 overflow-auto'>
            <form id="mission-form" onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    {/* Mission Name */}
                    <div>
                        <Label className='pl-2' htmlFor="mission_name">Mission Name</Label>
                        <Input
                            id="mission_name"
                            type="text"
                            value={data.mission_name}
                            onChange={(e) => {
                                setData('mission_name', e.target.value);
                            }}
                            placeholder="Mission Name"
                            autoComplete='off'
                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                        />
                        <InputError message={clientErrors.mission_name || errors.mission_name} />
                    </div>

                    {/* Textarea for Mission Description */}
                    <div>
                        <Label className='pl-2' htmlFor="mission_description">Mission Description</Label>
                        <Textarea
                            value={data.mission_description}
                            onChange={(e) => {
                                setData('mission_description', e.target.value);
                            }}
                        />
                        {(clientErrors.mission_description || errors.mission_description) && (
                            <p className="text-red-500 text-sm mt-2">
                            {clientErrors.mission_description || errors.mission_description}
                            </p>
                        )}
                    </div>

                    {/* Difficulty Level */}
                    <div>
                        <Label className='pl-2' htmlFor="difficulty_level">Difficulty Level</Label>
                        <Select2
                            placeholder="Select Difficulty Level"
                            value={
                                difficultyLevelOptions.find((opt: any) => opt.value === data.difficulty_level) || null
                            }
                            onChange={(selected) => {
                                const value = selected?.value ?? "";
                                setData("difficulty_level", value);
                            }}
                            options={difficultyLevelOptions}
                            isClearable
                        />
                        <InputError message={clientErrors.difficulty_level || errors.difficulty_level} />
                    </div>

                    {/* Grade Level */}
                    <div>
                        <Label className='pl-2' htmlFor="mission_name">Grade Level</Label>
                        <Select2
                            placeholder="Select Grade Level"
                            value={
                                gradeOptions.find((opt: any) => opt.value === data.grade_id) || null
                            }
                            onChange={(selected) => {
                                const value = selected?.value ?? "";
                                setData("grade_id", Number(value));
                            }}
                            options={gradeOptions}
                            isClearable
                        />
                        <InputError message={clientErrors.grade_id || errors.grade_id} />
                    </div>
                    <div>
                        <Checkbox
                            className="border-black"
                            checked={data?.is_champion ?? false}
                            onCheckedChange={(checked: boolean) => {
                                setData("is_champion", checked === true);
                            }}
                        />
                        <Label className='pl-2' htmlFor="">Is this Champion Mission?</Label>
                        <InputError message={clientErrors.is_champion || errors.is_champion} />
                    </div>
                    {/* Upload Image */}
                    <div>
                        <Label className='pl-2' htmlFor="image">Upload Image</Label>
                        <ImageUploader2
                            onFileChange={(file) => {
                                setData('image', file);
                            }}
                            error={clientErrors.image || errors.image}
                            initialImage={typeof mission?.image === 'string' ? mission?.image : null}
                        />
                        {/* <InputError message={clientErrors.image || errors.image} /> */}
                    </div>
                </div>
            </form>
        </div>
    )
}
