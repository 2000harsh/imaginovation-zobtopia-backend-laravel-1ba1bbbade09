import { useState, useEffect } from 'react';
import { z } from 'zod';
import { usePage, router } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import DateInput from '@/components/ui/date-input';
import DurationPickerWithMUI from '@/components/duration-picker';
import { Button } from '@/components/ui/button';
import Images from '@/themes';
import dayjs from 'dayjs';

/* -------------------- validation schema -------------------- */
const schema = z.object({
    due_date: z.string().min(1, 'Due date is required'),
    task_time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Task time is required (HH:mm)'),
    group_id: z.string(),
    mission_ids: z.array(z.string()).min(1, 'Select at least one mission'),
});

type FormValues = z.infer<typeof schema>;

/* -------------------- component -------------------- */
export default function AssignForm({ missions, group }: any) {
    const page = usePage();
    type PageProps = {
        errors?: Record<string, string[]>;
    };

    const { props } = usePage<PageProps>();
    const serverErrors = props.errors ?? {}
    const urlSegments = page.url.split('/');
    const groupId = urlSegments.at(-1)!.split('?')[0];

    /* 🗂  mission_ids for the hidden inputs */
    const missionIds: string[] =
        missions?.map((m: any) => String(m?.mission_id) ?? '') ?? [];

    const toHHMM = (val: string) => (val && val.length === 8 ? val.slice(0, 5) : val);

    /* PRE-SELECTED date & time (if the group already has an assignment) */
    const rawTaskTime = group?.assigned_mission?.[0]?.task_time ?? '';
    
    const formattedInitialDueDate = group?.assigned_mission?.[0]?.due_date
                    ? dayjs(group?.assigned_mission?.[0]?.due_date).format('MM-DD-YYYY')
                    : dayjs().add(30, 'day').format('MM-DD-YYYY'); // Default: current + 30 days
    const initialTaskTime = toHHMM(rawTaskTime) || '00:30'; // Default to 30 minutes if no task time is set

    /* -------------------- local UI state -------------------- */
    const [duration, setDuration] = useState(initialTaskTime);
    const [dueDate, setDueDate] = useState(formattedInitialDueDate);

    /* -------------------- RHF setup -------------------- */
    const {
        register,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            due_date: dueDate,
            task_time: duration,
            group_id: groupId,
            mission_ids: missionIds,
        },
    });

    /* Keep form state in sync with local widgets */
    useEffect(() => setValue('due_date', dueDate), [dueDate, setValue]);
    useEffect(() => setValue('task_time', duration), [duration, setValue]);

    console.log('dueDate:', dueDate);
    console.log(serverErrors)
    /* -------------------- submit -------------------- */
    const onSubmit = (data: FormValues) =>
        router.post(route('principal.intervention.update-assign-mission'), data);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="my-6 rounded-3xl border-4 bg-white p-4">
                {/* Basic Detail */}
                <div className="rounded-3xl border-2 bg-[#F9F9FB] p-4">
                    <span className="font-medium">Basic Detail</span>

                    <div className="mt-4 flex gap-4">
                        {/* Task Time (HH:mm) */}
                        <div className="w-full">
                            <DurationPickerWithMUI
                                value={duration}
                                onChange={(val) => {
                                    setDuration(val);
                                    setValue('task_time', val, { shouldValidate: true });
                                }}
                            />
                            {(errors.task_time?.message || serverErrors.task_time) && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.task_time?.message || serverErrors.task_time}
                                </p>
                            )}
                        </div>

                        {/* Due Date */}
                        <div className="w-full">
                            <DateInput
                                id="due_date"
                                disablePast
                                icon={<img src={Images.calender} />}
                                value={dueDate}
                                onChange={(val) => {
                                    const formattedDisplayDate = dayjs(val).format('MM-DD-YYYY');
                                    setDueDate(formattedDisplayDate);
                                    setValue('due_date', val, { shouldValidate: true });
                                }}
                                placeholder="Due Date"
                            />
                            {(errors.due_date?.message || serverErrors.due_date) && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.due_date?.message || serverErrors.due_date}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Hidden fields */}
                <input type="hidden" {...register('group_id')} />
                {missionIds.map((id, idx) => (
                    <input
                        key={idx}
                        type="hidden"
                        value={id}
                        {...register(`mission_ids.${idx}` as const)}
                    />
                ))}

                {/* Actions */}
                <div className="my-6 flex justify-end gap-4">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => router.visit(`/principal/intervention/${groupId}`)}
                    >
                        Cancel
                    </Button>
                    <Button type="submit">Assign Mission</Button>
                </div>
            </div>
        </form>
    );
}
