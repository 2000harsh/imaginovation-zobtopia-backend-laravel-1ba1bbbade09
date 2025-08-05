import { useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { z } from "zod";
import Select2 from '@/components/ui/select2';

interface StageDetails {
    standards?: [];
    stage?: any;
    worldId?: number;
    onSuccess?: () => void;
}
export default function StageForm({
    standards,
    stage,
    worldId,
    onSuccess
}: StageDetails) {

    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const { data, setData, patch, errors, post } =
        useForm<Required<{
            stage_name: string;
            world_id: number;
            standard_id: number;
        }>>({
            stage_name: stage?.stage_name ?? '',
            world_id: worldId,
            standard_id: Number(stage?.standard_id) ?? '',
        });

    const stageSchema = z.object({
        stage_name: z.string().min(1, "Stage name must be at least 1 character").max(100),
        standard_id: z.number().optional(),
    });

    const standardOptions = standards?.map((standard: any) => ({
        value: standard.id,
        label: `${standard.name}`,
    }));

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            stageSchema.parse(data);
            stage?.id
                ? patch(route('admin.mission.update-stage', { id: stage?.id }), {
                    onSuccess: () => {
                        onSuccess?.(); // Close modal on success
                    },
                })
                : post(route('admin.mission.store-stage'), {
                    onSuccess: () => {
                        onSuccess?.(); // Close modal on success
                    },
                });
        } catch (err: any) {
            console.log(err);
            const formattedErrors = err.flatten().fieldErrors;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    return (
        <div>
            <form id="stage-form" onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    {/* Stage Name */}
                    <div>
                        <Label className='pl-2' htmlFor="stage_name">Stage Name</Label>
                        <Input
                            id="stage_name"
                            type="text"
                            value={data.stage_name}
                            onChange={(e) => {
                                setData('stage_name', e.target.value);
                            }}
                            placeholder="Enter Stage Name"
                            autoComplete='off'
                            className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                        />
                        <InputError message={clientErrors.stage_name || errors.stage_name} />
                    </div>
                    <div>
                        <Label className='pl-2' htmlFor="standard_id">Standard</Label>
                        <Select2
                            placeholder="Select Standard"
                            value={
                                standardOptions?.find((opt: any) => String(opt.value) === String(data.standard_id)) || null
                            }
                            onChange={(selected) => {
                                const value = selected?.value ?? "";
                                setData("standard_id", Number(value));
                            }}
                            options={standardOptions}
                            isClearable
                        />
                        <InputError message={clientErrors.standard_id || errors.standard_id} />
                    </div>
                </div>
            </form>
        </div>
    )
}
