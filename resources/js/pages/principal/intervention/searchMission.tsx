import Select2 from '@/components/ui/select2';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import MissionSearchHeader from '@/components/assignMission/missionSearchHeader';
import MissionCard from '@/components/assignMission/missionAccordian';
import { z } from 'zod';

export default function SearchMission({ intervention, assignedMissions = [], missions, grades, options, group_id, success, error, uid }: any) {
    const groupId = group_id; //urlSegments[urlSegments.length - 1].split('?')[0];
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: route('principal.intervention.index') },
        { title: 'Group Detail', href: route('principal.intervention.show', { id: groupId }) },
        { title: 'Assign Mission', href: route('principal.intervention.search-mission', { group_id: groupId }) },
    ];
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const { data, setData, errors, post } = useForm({
        search_keyword: options?.search_keyword ?? '',
        grade_id: intervention?.grade?.id ?? '',
        group_id: groupId,
        mission_ids: intervention?.missions?.map((m: any) => m.id) ?? []
    });

    const gradeOptions = grades?.map((grade: any) => ({
        value: grade.id,
        label: `${grade?.grade_name ?? ''}`,
    })) || [];

    const searchRecord = (overrides: Partial<typeof data> = {}) => {
        const finalData = { ...data, ...overrides };
        const baseUrl = route('principal.intervention.search-mission', { group_id: groupId });

        const queryString = new URLSearchParams({
            search_keyword: finalData.search_keyword || '',
        }).toString();

        const finalUrl = `${baseUrl}?${queryString}`;

        router.visit(finalUrl, {
            method: 'get',
            replace: true,
            preserveScroll: true,
            preserveState: true,

            only: [],
        });
    };


    const assignMissionSchema = z.object({
        mission_ids: z.array(z.number()).min(1, 'Please select at least one mission'),
    });

    const assignMission = (missionIds: number[] = data.mission_ids) => {
        try {
            assignMissionSchema.parse({ mission_ids: missionIds });
            setClientErrors({});
            post(route('principal.intervention.assign-mission'), {
                preserveScroll: true,
                data: { ...data, mission_ids: missionIds },
            });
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

            <div className="flex flex-col rounded-3xl border-4 bg-white p-4">
                <span className="text-[1.375rem] font-medium text-[#050506]">Search for a Mission</span>
                <span className="text-[#767D89] font-medium font-teachers text-[1rem]">Find and assign the perfect mission for your class.</span>

                <div className="my-6 flex justify-between gap-4">
                    <MissionSearchHeader
                        value={data.search_keyword}
                        setValue={(val: string) => setData('search_keyword', val)}
                        data={data}
                        searchRecord={searchRecord}
                    />
                    <div>
                        <Select2
                            placeholder="Grade"
                            value={gradeOptions.find((opt: any) => opt.value == intervention?.grade_id) || null}
                            onChange={(selected) => {
                                const gradeId = selected?.value ?? '';
                                const updatedData = { ...data, grade_id: gradeId };
                                setData('grade_id', gradeId);
                                //searchRecord(updatedData);
                            }}
                            options={gradeOptions}
                            isDisabled
                            isClearable
                        />
                    </div>
                </div>

                <div className="flex flex-col">
                    <span className="text-[1.125rem] font-medium text-[#050506] mb-4">
                        Showing multiplication content for {gradeOptions.find((opt: any) => opt?.value === intervention?.grade_id)?.label || 'All Grades'}
                    </span>

                    {(clientErrors.mission_ids || errors.mission_ids) && (
                        <p className="text-sm text-red-500 mt-2">
                            {clientErrors.mission_ids || errors.mission_ids}
                        </p>
                    )}

                    {assignedMissions.length > 0 &&
                        assignedMissions.map((missionGroup: any) => {
                            if (missionGroup?.missions?.length > 0) {
                                return (
                                    <MissionCard
                                    key={missionGroup.id}
                                    title={missionGroup.stage_name}
                                    standard={missionGroup.standard?.name}
                                    missionCount={missionGroup.missions.length}
                                    missions={missionGroup.missions}
                                    difficulty="Easy to Hard"
                                    selectedMissionIds={data.mission_ids}
                                    setSelectedMissionIds={(ids) => setData('mission_ids', ids)}
                                    onAssignAll={(newMissionIds) => {
                                        const existingIds = data.mission_ids;
                                        const combined = [...new Set([...existingIds, ...newMissionIds])];

                                        const isChanged = combined.length !== existingIds.length;

                                        if (isChanged) {
                                            setData('mission_ids', combined);
                                            assignMission(combined); // Pass array, not object
                                        }
                                    }}
                                    onAssignSingle={(id) => {
                                        const existingIds = data.mission_ids;
                                        const isAlreadySelected = existingIds.includes(id);

                                        if (!isAlreadySelected) {
                                            const updated = [...existingIds, id];
                                            setData('mission_ids', updated);
                                            assignMission(updated); // Pass array
                                        }
                                    }}
                                    />
                                );
                            }
                            return null;
                        })
                    }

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
                                        onAssignAll={(newMissionIds) => {
                                            const existingIds = data.mission_ids;
                                            const combined = [...new Set([...existingIds, ...newMissionIds])];

                                            const isChanged = combined.length !== existingIds.length;

                                            if (isChanged) {
                                                setData('mission_ids', combined);
                                                assignMission(combined); // Pass array, not object
                                            }
                                        }}
                                        onAssignSingle={(id) => {
                                            const existingIds = data.mission_ids;
                                            const isAlreadySelected = existingIds.includes(id);

                                            if (!isAlreadySelected) {
                                                const updated = [...existingIds, id];
                                                setData('mission_ids', updated);
                                                assignMission(updated); // Pass array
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

                    {((assignedMissions.length > 0) || (missions?.length > 0)) && (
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
