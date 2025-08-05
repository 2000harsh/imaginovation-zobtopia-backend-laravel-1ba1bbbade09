import Select2 from '@/components/ui/select2';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import MissionSearchHeader from '@/components/assignMission/missionSearchHeader';
import MissionCard from '@/components/assignMission/missionAccordian';
import { z } from 'zod';

export default function SearchMission({ missions, grades, options, success, error, uid }: any) {
    const page = usePage();
    const { auth } = page.props as any;
    const teacher = auth.teacher;
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Assign Mission', href: route('teacher.assign-mission.index') },
    ];
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const { data, setData, errors, post } = useForm({
        search_keyword: options?.search_keyword ?? '',
        mission_ids: []
    });

    const gradeOptions = grades?.map((grade: any) => ({
        value: grade.id,
        label: `${grade?.grade_name ?? ''}`,
    })) || [];

    const searchRecord = (params: any) => {
        router.get(route('teacher.assign-mission.index', params));
    };

    const assignMissionSchema = z.object({
        mission_ids: z.array(z.number()).min(1, 'Please select at least one mission'),
    });

    const assignMission = (e?: any) => {
        if (e && typeof e.preventDefault === 'function') {
            e.preventDefault();
        }

        try {
            assignMissionSchema.parse(data);
            setClientErrors({});
            post(route('teacher.assign-mission.store'))
        } catch (err: any) {
            if (err?.name === 'ZodError') {
                const formattedErrors = err.flatten().fieldErrors;
                const newErrors = Object.fromEntries(
                    Object.entries(formattedErrors || {}).map(([k, v]) => [k, v?.[0] || ''])
                );
                setClientErrors(newErrors);
            } else {
                console.error('Unexpected error:', err);
            }
        }
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Assign Mission" />

            <div className="flex flex-col rounded-3xl border-4 bg-white p-4 flex-grow">
                <span className="text-[1.375rem] font-medium">Search for a Mission</span>
                <span className="font-teachers text-[#767D89] font-medium text-[1rem]">Find and assign the perfect mission for your class.</span>

                <div className="my-6 flex justify-between gap-3">
                    <MissionSearchHeader
                        value={data.search_keyword}
                        setValue={(val: string) => setData('search_keyword', val)}
                        data={data}
                        searchRecord={searchRecord}
                    />
                    
                    <Select2
                        placeholder="Grade"
                        value={gradeOptions.find((opt: any) => opt.value == teacher?.grade_id) || null}
                        onChange={(selected) => {
                            const gradeId = selected?.value ?? '';
                            const updatedData = { ...data, grade_id: gradeId };
                            setData('grade_id', gradeId);
                            searchRecord(updatedData);
                        }}
                        options={gradeOptions}
                        isDisabled
                        isClearable
                    />
                </div>

                <div className="flex flex-col">
                    <span className="font-medium text-[1.125rem] mb-4">
                        Showing multiplication content for {gradeOptions.find((opt: any) => opt?.value === teacher?.grade_id)?.label || 'All Grades'}
                    </span>

                    {(clientErrors.mission_ids || errors.mission_ids) && (
                        <p className="text-sm text-red-500 mt-2">
                            {clientErrors.mission_ids || errors.mission_ids}
                        </p>
                    )}

                    {missions && missions.length > 0 ? (
                        missions.map((mission: any) => {
                            // Ensure only stages with missions_count > 0 are rendered
                            if (mission?.missions.length > 0) {
                                return (
                                    <MissionCard
                                        key={mission?.id}
                                        title={mission?.stage_name}
                                        standard={mission?.standard?.name}
                                        missionCount={mission?.missions.length}
                                        missions={mission?.missions}
                                        difficulty="Easy to Hard"
                                        selectedMissionIds={data.mission_ids}
                                        setSelectedMissionIds={(ids) => setData('mission_ids', ids)}
                                        onAssignAll={(missionIds) => {
                                            setData('mission_ids', missionIds);
                                            if (missionIds.length > 0) {
                                                assignMission();
                                            }
                                        }}
                                        onAssignSingle={(id) => {
                                            setData('mission_ids', [id]);
                                            if (id) {
                                                assignMission();
                                            }
                                        }}
                                    />
                                );
                            }
                            return null;
                        })
                    ) : (
                        <div className="mt-4 text-[#767D89]">No missions found.</div>
                    )}
                    {missions?.length > 0 && (
                        <div className="mt-4 flex justify-end">
                            <Button
                                type="button"
                                variant="primary"
                                onClick={() => assignMission(data?.mission_ids)}
                            >
                                Assign Selected Mission
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
