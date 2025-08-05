import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Select2 from '@/components/ui/select2';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import axios from 'axios';
import clsx from 'clsx';
import { FormEventHandler, useEffect, useRef, useState } from 'react';
import { z } from 'zod';

const tableFields = [
    { name: '', sort: false, column_name: 'checkbox' },
    { name: 'Student Name', sort: true, column_name: 'student_first_name' },
    { name: 'Student Id', sort: true, column_name: '' },
    { name: 'Grade', sort: true, column_name: '' },
    { name: 'Accuracy', sort: true, column_name: '' },
    { name: 'Status', sort: true, column_name: '' },
    { name: 'Actions' },
];

export default function CreateOrUpdate({ grades, intervention, options }: { grades: any; intervention: any; options?: any; }) {
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
    const [previousSelectedStudentIds, setPreviousSelectedStudentIds] = useState<number[]>([]);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const { data, setData, patch, errors, processing, post } = useForm<
        Required<{
            group_name: string;
            grade_id: number;
            student_ids: number[];
            order_column: string;
            order_by: string;
            search_keyword: string;
            filter: string;
        }>
    >({
        group_name: intervention?.group_name ?? '',
        grade_id: intervention?.grade_id ?? '',
        student_ids: [],
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: '',
        filter: options?.filter ?? '',
    });

    const [lastSearched, setLastSearched] = useState('');
    const [value, setValue] = useState('');
    const [students, setStudents] = useState([]);
    const inputRef = useRef(null);

    const title = intervention?.id ? 'Edit Intervention' : 'Add New Intervention';
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: '/principal/intervention' },
        { title, href: '/principal/intervention/create' },
    ];

    const gradeOptions =
        grades?.map((grade: any) => ({
            value: grade.id,
            label: `${grade?.grade_name ?? ''}`,
        })) || [];

    useEffect(() => {
        setData('student_ids', selectedStudentIds);
    }, [selectedStudentIds]);

    useEffect(() => {
        if (intervention?.grade_id) {
            axios
                .get(route('principal.intervention.students-by-grade'), {
                    params: { grade_id: intervention.grade_id },
                })
                .then((res) => {
                    setStudents(res.data);
                    const ids = intervention?.students?.map((s: any) => s.id) || [];
                    setSelectedStudentIds(ids);
                    setPreviousSelectedStudentIds(ids);
                })
                .catch(() => setStudents([]));
        }
    }, [intervention?.grade_id]);

    const interventionSchema = z.object({
        group_name: z.string().min(1, 'Please enter group name'),
        grade_id: z.coerce.number().min(1, 'Please select a grade/class'),
        student_ids: z.array(z.number()).min(1, 'Please select at least one student'),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        try {
            interventionSchema.parse(data);
            setClientErrors({});
            if (intervention?.id) {
                patch(route('principal.intervention.update', { id: intervention.id }), {
                    preserveScroll: true,
                });
            } else {
                post(route('principal.intervention.store'), {
                    preserveScroll: true,
                });
            }
        } catch (err: any) {
            if (err?.name === 'ZodError') {
                const formattedErrors = err.flatten().fieldErrors;
                const newErrors = Object.fromEntries(Object.entries(formattedErrors || {}).map(([k, v]) => [k, v?.[0] || '']));
                setClientErrors(newErrors);
            } else {
                console.error('Unexpected error:', err);
            }
        }
    };

    const handleToggleAll = () => {
        const allIds = students?.data?.map((s: any) => s.id) || [];
        setSelectedStudentIds(selectedStudentIds.length === allIds.length ? [] : allIds);
    };

    const handleCheckboxChange = (id: number) => {
        setSelectedStudentIds((prev) => (prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]));
    };

    const searchRecord = (params: any) => {
        axios
            .get(route('principal.intervention.students-by-grade'), {
                params: {
                    grade_id: data.grade_id,
                    search_keyword: params.search_keyword,
                },
            })
            .then((res) => setStudents(res.data))
            .catch(() => setStudents([]));
    };

    const handleSearch = () => {
        const trimmed = value.trim();
        if (trimmed !== lastSearched) {
            setLastSearched(trimmed);
            // searchRecord({ ...data, search_keyword: trimmed });
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    };

    const getPerformanceStatus = (percentage: number) => {
        if (percentage >= 80) {
            return {
                label: "Proficient",
                color: "text-green-600",
                bg: "bg-green-100",
            };
        } else if (percentage >= 50) {
            return {
                label: "Developing",
                color: "text-orange-600",
                bg: "bg-orange-100",
            };
        } else if (percentage > 0 && percentage < 50) {
            return {
                label: "Needs Support",
                color: "text-red-600",
                bg: "bg-red-100",
            };
        }else {
            return {
                label: "-",
                // color: "text-red-600",
                // bg: "bg-red-100",
            };
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            <div className="relative mb-6 rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
            </div>

            <div className="rounded-3xl border-4 bg-white">
                <form className="space-y-6 p-6">
                    <h2 className="mb-5 text-xl font-medium">Intervention Details</h2>
                    <div className="grid grid-cols-1 gap-6 rounded-3xl border-1 bg-[#F9F9FB] p-4 md:grid-cols-2">
                        <div>
                            <Label htmlFor="group_name">Group Name</Label>
                            <Input
                                id="group_name"
                                type="text"
                                value={data.group_name}
                                onChange={(e) => setData('group_name', e.target.value)}
                                placeholder="Group Name"
                                className="h-14 rounded-4xl border px-5 text-base font-medium"
                            />
                            <InputError message={clientErrors.group_name || errors.group_name} />
                        </div>
                        <div>
                            <Label htmlFor="grade_id">Select Grade</Label>
                            <Select2
                                placeholder="Select Grade"
                                value={gradeOptions.find((opt: any) => opt.value == data.grade_id) || null}
                                onChange={(selected) => {
                                    const gradeId = selected?.value ?? '';
                                    // Check for update mode and grade change
                                    const isUpdateMode = !!intervention?.id;

                                    const isGradeChanged = isUpdateMode && gradeId && gradeId != intervention.grade_id;

                                    // Clear selected students only if grade changed
                                    if (isGradeChanged) {
                                        setSelectedStudentIds([]);
                                    } else {
                                        setSelectedStudentIds(previousSelectedStudentIds)
                                    }

                                    setData('grade_id', gradeId);

                                    if (gradeId) {
                                        axios
                                            .get(route('principal.intervention.students-by-grade'), {
                                                params: { grade_id: gradeId },
                                            })
                                            .then((res) => setStudents(res.data))
                                            .catch(() => setStudents([]));
                                    } else {
                                        setStudents([]);
                                    }
                                }}
                                options={gradeOptions}
                                isClearable
                            />
                            <InputError message={clientErrors.grade_id || errors.grade_id} />
                        </div>
                    </div>

                    <div className="my-6 flex justify-between rounded-3xl bg-[#eaf4fc] p-4">
                        <span className="text-[22px] font-bold text-[#1481DC]">Select Students</span>
                        <div className="relative flex h-13 w-2xs items-center justify-end rounded-full bg-white px-5">
                            <Input
                                ref={inputRef}
                                value={value}
                                onChange={(e) => {
                                    const newValue = e.target.value;
                                    setValue(newValue);
                                    if (newValue.trim() === '') {
                                        setLastSearched('');
                                        searchRecord({ ...data, search_keyword: '' });
                                    }
                                }}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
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
                                        searchRecord({ ...data, search_keyword: '' });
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

                    <div className="mb-8 overflow-auto">
                        <table className="w-full text-sm text-gray-700">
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
                                                    field.name
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="text-center">
                                {data.grade_id && students?.data?.length !== 0 ? (
                                    students?.data?.map((student: any, index: number) => (
                                        <tr className="border-light-shade border-t bg-white" key={index}>
                                            <td className="px-6 py-5">
                                                <Checkbox
                                                    checked={selectedStudentIds.includes(student.id)}
                                                    onCheckedChange={() => handleCheckboxChange(student.id)}
                                                    className="border-black"
                                                />
                                            </td>
                                            <td className="px-2 py-4">
                                                <div className="flex items-center gap-4 pl-10">
                                                    <img
                                                        src={student.profile_image || Images.studentAvatar}
                                                        alt={student.student_first_name}
                                                        className="h-12 w-12 rounded-full object-cover"
                                                    />
                                                    <span className="flex justify-start font-medium text-gray-900">
                                                        {student.student_last_name}, {student.student_first_name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                                                {student?.student_id ?? '-'}
                                            </td>
                                            <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                                                {student?.grade?.grade_name ?? '-'}
                                            </td>
                                            <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">{student?.average_score ?? '-'}{student?.average_score > 0 ? '%' : ''}</td>
                                            <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                                                    {(() => {
                                                        const status = getPerformanceStatus(student.average_score ?? 0);
                                                        return (
                                                            <span className={clsx("rounded-full px-4 py-2 text-sm font-semibold", status.color, status.bg)}>
                                                                {status.label}
                                                            </span>
                                                        );
                                                    })()}
                                            </td>
                                            <td className="border-l px-6 py-5">
                                                <div className="flex items-center gap-2">
                                                    <Button variant="primary" className="h-9 min-w-16 px-4 py-2" asChild>
                                                        <Link href={route('principal.manage-student.show', { id: student.id })}>View</Link>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr className="boder-light-shade border-t bg-white">
                                        <td className="px-6 py-4" colSpan={7} align="center">
                                            No record found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {(clientErrors.student_ids || errors.student_ids) && (
                            <div className="px-6 pt-2 text-sm text-red-600">{clientErrors.student_ids || errors.student_ids}</div>
                        )}
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Button type="button" variant="secondary" disabled={processing} asChild>
                            <Link href={route('principal.intervention.index')}>Cancel</Link>
                        </Button>
                        <Button type="button" disabled={processing} onClick={submit}>
                            {intervention?.id ? 'Update' : 'Save'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
