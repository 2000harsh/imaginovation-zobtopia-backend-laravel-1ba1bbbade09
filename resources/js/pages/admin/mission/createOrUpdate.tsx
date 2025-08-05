import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Inertia } from '@inertiajs/inertia';
import { z } from "zod";

export default function CreateOrUpdate({
    mission,
    success,
    error,
    uid,
    standards,
}: {
    mission?: any
    success?: any
    error?: any
    uid?: any
    standards?: [];
}) {
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const title = mission?.id ? 'Update Mission' : 'Add Mission';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Missions',
            href: '/admin/mission',
        },
        {
            title,
            href: '/admin/mission/create',
        },
    ];
    const { data, setData, patch, errors, processing, post } =
        useForm<Required<{
            world_name: string;
            reward_points: string;
        }>>({
            world_name: mission?.world_name ?? '',
            reward_points: String(mission?.reward_points ?? ''),
        });

    const worldSchema = z.object({
        world_name: z.string().min(1, "World name must be at least 1 character").max(100),
        reward_points: z.string().regex(/^\d+$/, { message: "Only numbers allowed in this field." }).min(1, "World name must be at least 1"),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            worldSchema.parse(data);
            mission?.id
                ? patch(route('admin.mission.update', { id: mission.id }))
                : post(route('admin.mission.store'));
        } catch (err: any) {
            const formattedErrors = err.flatten().fieldErrors;
            const newErrors = Object.fromEntries(
                Object.entries(formattedErrors).map(([key, value]) => [key, value?.[0] || ''])
            );
            setClientErrors(newErrors);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title={title} />
            <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                <div className="flex flex-col p-6">

                    <form onSubmit={submit} className="space-y-6">
                        <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl">
                            <h2 className="text-xl font-medium mb-5">Mission Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* World Name */}
                                <div>
                                    <Label htmlFor="world_name">World Name</Label>
                                    <Input
                                        id="world_name"
                                        type="text"
                                        value={data.world_name}
                                        onChange={(e) => {
                                            setData('world_name', e.target.value);
                                        }}
                                        placeholder="Enter World Name"
                                        autoComplete='off'
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.world_name || errors.world_name} />
                                </div>

                                {/* Reward Points */}
                                <div>
                                    <Label htmlFor="reward_points">Reward Points</Label>
                                    <Input
                                        id="reward_points"
                                        type="text"
                                        value={data.reward_points}
                                        onChange={(e) => {
                                            setData('reward_points',String(e.target.value));
                                        }}
                                        onBeforeInput={(e) => {
                                            if (!/^\d$/.test(e.data ?? '')) {
                                                e.preventDefault();
                                            }
                                        }}
                                        onKeyDown={(e) => {
                                            const allowedKeys = [
                                                'Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'
                                            ];
                                            if (
                                                !allowedKeys.includes(e.key) &&
                                                !/^\d$/.test(e.key)
                                            ) {
                                                e.preventDefault();
                                            }
                                        }}
                                        placeholder="Enter Reward Points"
                                        autoComplete="off"
                                        className="text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5"
                                    />
                                    <InputError message={clientErrors.reward_points || errors.reward_points} />
                                </div>


                            </div>
                        </div>
                        <div className="flex justify-end space-x-4">
                            <Button
                                type="button"
                                variant="secondary"
                                disabled={processing}
                                onClick={() => Inertia.visit(route('admin.mission.index'))}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {mission?.id ? 'Update' : 'Save'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
