import DurationPickerWithMUI from '@/components/duration-picker';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import DateInput from '@/components/ui/date-input';
import Images from '@/themes';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router, usePage } from '@inertiajs/react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { useEffect, useState, useRef } from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { z } from 'zod';

const schema = z.object({
    due_date: z.string().min(1, 'Due date is required'),
    task_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Task time is required (HH:mm)'),
    mission_ids: z.array(z.string()).min(1, 'Select at least one mission'),
});

const tableFields = [
    { name: '', sort: false, column_name: 'checkbox' },
    { name: 'Student Name', sort: true, column_name: 'student_first_name' },
    { name: 'Student Id', sort: true, column_name: 'student_id' },
    { name: 'Grade', sort: true, column_name: 'grade_name' },
    { name: 'Accuracy', sort: true, column_name: 'average_score' },
    { name: 'Status', sort: true, column_name: 'performance' },
    { name: 'Actions' },
];

type FormValues = z.infer<typeof schema>;

export default function AssignForm({ missions, group, students, assignedStudents, options }: any) {
    const { url } = usePage();
    const urlParts = window.location.pathname.split('/');
    const missionId = urlParts[urlParts.length - 1];
    const inputRef = useRef<HTMLInputElement>(null);

    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const [value, setValue] = useState('');
    const [studentsList, setStudentsList] = useState(students?.data ?? []);
    const [filterParams, setFilterParams] = useState({
        order_column: options?.order_column || '',
        order_by: options?.order_by || '',
        search_keyword: options?.search_keyword || '',
    });

    const isEditRoute = url.includes('/class-progress/edit');
    useEffect(() => {
        const assignedIds = assignedStudents?.map((s: any) => s.id) ?? [];
        setSelectedStudentIds((prev) => [...new Set([...prev, ...assignedIds])]);
    }, [assignedStudents]);

    const { props } = usePage<{ errors?: Record<string, string[]> }>();
    const serverErrors = props.errors ?? {};

    const missionIds: string[] = missions?.map((m: any) => String(m?.id) ?? '') ?? [];

    const toHHMM = (val: string) => (val && val.length === 8 ? val.slice(0, 5) : val);
    const rawTaskTime = group?.assigned_mission?.[0]?.task_time ?? '';
    const formattedInitialDueDate = group?.assigned_mission?.[0]?.due_date
        ? dayjs(group?.assigned_mission?.[0]?.due_date).format('MM-DD-YYYY')
        : dayjs().add(30, 'day').format('MM-DD-YYYY');

    const initialTaskTime = toHHMM(rawTaskTime) || '00:30';

    const [duration, setDuration] = useState(initialTaskTime);
    const [dueDate, setDueDate] = useState(formattedInitialDueDate);

    const {
        register,
        setValue: setFormValue,
        handleSubmit,
        formState: { errors },
    } = useHookForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            due_date: formattedInitialDueDate,
            task_time: initialTaskTime,
            mission_ids: missionIds,
        },
    });

    useEffect(() => setFormValue('due_date', dueDate), [dueDate, setFormValue]);
    useEffect(() => setFormValue('task_time', duration), [duration, setFormValue]);

    const handleToggleAll = () => {
        const allIds = students?.data?.map((s: any) => s.id) || [];
        setSelectedStudentIds(selectedStudentIds.length === allIds.length ? [] : allIds);
    };

    const handleCheckboxChange = (id: number) => {
        setSelectedStudentIds((prev) => (prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]));
    };

    const onSubmit = (data: FormValues) => {
        setFormSubmitted(true);
        if (!selectedStudentIds.length) return;
        const payload = {
            ...data,
            student_ids: selectedStudentIds.map(String),
        };
        const routeName = isEditRoute
            ? route('teacher.class-progress.update', { mission_id: missionId })
            : route('teacher.assign-mission.store-student');

        router.post(routeName, payload);
    };

    const toggleColumnOrder = (e, column) => {
        e.preventDefault();
        const newOrderBy = filterParams.order_by === 'asc' ? 'desc' : 'asc';
        const updated = { ...filterParams, order_column: column, order_by: newOrderBy };
        setFilterParams(updated);
        searchRecord(updated);
    };

    const renderSortIcons = (columnName: string) => {
        return (
            <div className="inline-flex relative w-5 h-5">
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === filterParams?.order_column && filterParams?.order_by === "asc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5" />
                </a>
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === filterParams?.order_column && filterParams?.order_by === "desc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5" />
                </a>
            </div>
        );
    };


    const searchRecord = (params: any) => {
        router.get(route('principal.assign-mission.assign-student', params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearch = () => {
        const trimmed = value.trim();
        if (trimmed === lastSearched) return;
        setLastSearched(trimmed);
        const updated = { ...filterParams, search_keyword: trimmed };
        setFilterParams(updated);
        searchRecord(updated);
    };
    const getPerformanceStatus = (percentage: number) => {
        if (percentage >= 80) {
            return { label: "Proficient", color: "text-green-600", bg: "bg-green-100" };
        } else if (percentage >= 50) {
            return { label: "Developing", color: "text-orange-600", bg: "bg-orange-100" };
        } else {
            return { label: "Needs Support", color: "text-red-600", bg: "bg-red-100" };
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="my-6 rounded-3xl border-4 bg-white p-6">
                {/* Basic Detail */}
                <div className="rounded-3xl border-2 border-[#E4E6ED] bg-[#F9F9FB] p-6">
                    <span className="font-teachers text-[1.125rem] font-semibold text-[#1A1A1A]">Basic Detail</span>
                    <div className="mt-4 flex flex-col gap-4 md:flex-row">
                        <div className="w-full">
                            <DurationPickerWithMUI
                                value={duration}
                                onChange={(val) => {
                                    setDuration(val);
                                    setValue('task_time', val, { shouldValidate: true });
                                }}
                                className="rounded-full border px-4 py-2"
                            />
                            {(errors.task_time?.message || serverErrors.task_time?.[0]) && (
                                <p className="mt-1 text-sm text-red-500">{errors.task_time?.message || serverErrors.task_time?.[0]}</p>
                            )}
                        </div>
                        <div className="w-full">
                            <DateInput
                                id="due_date"
                                disablePast
                                icon={<img src={Images.calender} />}
                                value={dueDate}
                                onChange={(val) => {
                                    setDueDate(val);
                                    setValue('due_date', val, { shouldValidate: true });
                                }}
                                placeholder="Due Date"
                                className="rounded-full border px-4 py-2"
                            />
                            {(errors.due_date?.message || serverErrors.due_date?.[0]) && (
                                <p className="mt-1 text-sm text-red-500">{errors.due_date?.message || serverErrors.due_date?.[0]}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Hidden fields */}
                <input type="hidden" />
                {missionIds.map((id, idx) => (
                    <input key={idx} type="hidden" value={id} {...register(`mission_ids.${idx}` as const)} />
                ))}

                {/* Student Selection Table */}
                <div className="mt-6 rounded-3xl border-2 border-[#E4E6ED] bg-[#F9F9FB] p-6">
                    <span className="text-[18px] font-semibold text-[#1A1A1A]">Assign to</span>
                    <div className="my-6 flex-row sm:flex gap-4 flex-col items-center justify-between rounded-3xl bg-[#1481DC17] p-6">
                        <h2 className="text-[20px] lg:text-left text-center lg:mb-0 mb-4 font-semibold text-[#1481DC]">Select Students</h2>
                        <div className="relative flex h-13 w-2xs items-center justify-end rounded-full bg-white px-5">
                            <Input
                                ref={inputRef}
                                value={value}
                                onKeyDown={(e) => {
                                    const newValue = e.target.value;
                                    setValue(newValue);
                                    if (newValue.trim() === '') {
                                        setLastSearched('');
                                        searchRecord({ ...filterParams, search_keyword: '' });
                                    }
                                }}
                                onBlur={handleSearch}
                                placeholder="Search name..."
                                className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0"
                            />
                            {value ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setValue('');
                                        setLastSearched('');
                                        searchRecord({ ...filterParams, search_keyword: '' });
                                        setTimeout(() => inputRef.current?.focus(), 50);
                                    }}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3"
                                >
                                    <svg
                                        className="h-4 w-4 text-gray-400 hover:text-gray-600"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            ) : (
                                <div className="pointer-events-none flex items-center pl-3">
                                    <img src={Images.Search} alt="Search" className="h-5 w-5 object-contain" />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="w-full overflow-x-auto">
                        <table className="mt-3 w-full text-sm text-gray-700">
                            <thead className="text-center">
                                <tr>
                                    {tableFields.map((field, index) => (
                                        <th
                                            key={index}
                                            className={clsx(
                                                'bg-primary text-primary-foreground font-teachers border-l border-[#666666] px-6 py-4 text-sm font-bold',
                                                {
                                                    'rounded-tl-[16px] border-transparent': index === 0,
                                                    'rounded-tr-[16px]': index === 6,
                                                },
                                            )}
                                        >
                                            <div className="flex items-center justify-center gap-1">
                                                {index === 0 ? (
                                                    <Checkbox
                                                        checked={students?.data?.length > 0 && selectedStudentIds.length === students.data.length}
                                                        onCheckedChange={handleToggleAll}
                                                    />
                                                ) : (
                                                    <>
                                                        <span>{field.name}</span>
                                                        {field.sort && renderSortIcons(field.column_name)}
                                                    </>
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="text-center">
                                {studentsList?.length ? (
                                    studentsList?.map((student: any, index: number) => {
                                        const isAssigned = assignedStudents?.some(
                                            (s: any) => s.id === student.id
                                        );

                                        return (
                                            <tr className="border-light-shade border-t bg-white" key={index}>
                                                <td className="px-6 py-5 border-r">
                                                    <Checkbox
                                                        checked={selectedStudentIds.includes(student.id)}
                                                        onCheckedChange={() => handleCheckboxChange(student.id)}
                                                        className="border-black"
                                                    />
                                                </td>
                                                <td className="min-w-[150px] px-2 py-4">
                                                    <div className="flex items-center gap-4 pl-0 lg:pl-10">
                                                        <div className="relative h-[2.8rem] w-[2.8rem] overflow-hidden rounded-full bg-[#FFD196] border border-1 border-b-3 border-r-3 border-[#F17B00]">
                                                            <img
                                                                src={student.profile_image || Images.studentAvatar}
                                                                alt={student.student_first_name}
                                                                className="absolute top-2 left-0 w-full h-auto scale-130 object-cover object-top"
                                                            />
                                                        </div>

                                                        <div className="text-left">
                                                            <span className="block font-medium text-gray-900">
                                                                {student.student_last_name}, {student.student_first_name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="border-l px-6 py-5">{student.student_id ?? '-'}</td>
                                                <td className="border-l px-6 py-5">{student.grade?.grade_name ?? '-'}</td>
                                                <td className="border-l px-6 py-5">
                                                    {student.average_score ?? '-'}
                                                    {student.average_score > 0 ? '%' : ''}
                                                </td>
                                                <td className="border-l px-6 py-5">
                                                    {(() => {
                                                        const status = getPerformanceStatus(student.average_score ?? 0);
                                                        return (
                                                            <span
                                                                className={clsx(
                                                                    'font-teachers rounded-full px-4 py-2 text-[0.875rem] font-medium',
                                                                    status.color,
                                                                    status.bg,
                                                                )}
                                                            >
                                                                {status.label}
                                                            </span>
                                                        );
                                                    })()}
                                                </td>
                                                <td className="border-l px-6 py-5">
                                                    <Button variant="primary" className="h-9 min-w-16 px-4 py-2" asChild>
                                                        <Link href={route('teacher.student.show', { id: student.id })}>View</Link>
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr className="border-light-shade border-t bg-white">
                                        <td colSpan={7} className="px-6 py-4 text-center">
                                            No record found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Show validation message only after form submit */}
                    {formSubmitted && !selectedStudentIds.length && <p className="px-6 pt-2 text-sm text-red-600">Select at least one student</p>}
                </div>

                {/* Buttons */}
                <div className="mt-6 flex justify-end gap-4">
                    <Button type="button" variant="secondary" onClick={() => router.visit(`/teacher/assign-mission`)}>
                        Cancel
                    </Button>
                    <Button type="submit">Assign Mission</Button>
                </div>
            </div>
        </form>
    );
}
