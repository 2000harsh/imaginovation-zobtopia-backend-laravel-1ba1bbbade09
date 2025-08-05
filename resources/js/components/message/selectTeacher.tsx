import { Checkbox } from '@/components/ui/checkbox';
import Images from '@/themes';
import { router, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import clsx from 'clsx';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Input } from '../ui/input';

const tableFields = [
    { name: 'Teacher Name', sort: true, column_name: 'student_first_name' },
    { name: 'Assigned Grade', sort: false, column_name: 'school_name' },
    { name: 'Actions' },
];

export default function SelectStudent({
    onSelectionChange,
    options,
    reset,
    from,
}: {
    onSelectionChange: (ids: number[], teachers: any[]) => void;
    options: any;
    reset?: boolean;
    from: string;
}) {
    const page = usePage();
    const prefix = page.url.split('/')[1] || 'admin';

    type Teacher = {
        id: number;
        teacher_first_name: string;
        teacher_last_name: string;
        profile_image?: string;
        grades: Array<{
            grade_name: string;
        }>;
    };

    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedTeacherIds, setSelectedTeacherIds] = useState<number[]>([]);
    const [selectedTeachers, setSelectedTeachers] = useState<any[]>([]);

    const [sort, setSort] = useState({
        order_column: 'teacher_first_name',
        order_by: 'asc',
    });

    const { data, setData } = useForm({
        order_column: options.order_column,
        order_by: options.order_by,
        search_keyword: options?.search_keyword ?? '',
        filter: options.filter,
    });

    const [value, setValue] = useState(data.search_keyword ?? '');
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const fetchTeachers = async () => {
        try {
            setLoading(true);
            const response = await axios.get(route(prefix + '.get-teachers'), {
                params: {
                    search_keyword: value,
                    order_column: sort.order_column,
                    order_by: sort.order_by,
                },
            });
            setTeachers(response.data.teachers.data || []);
        } catch (err) {
            console.error('Failed to fetch teachers', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, [sort]);

    useEffect(() => {
        if (reset) {
            setSelectedTeacherIds([]);
            setSelectedTeachers([]);
        }
    }, [reset]);

    const searchRecord = (params: any) => {
        router.get(
            route(prefix + '.' + from, {
                ...params,
                order_column: sort.order_column,
                order_by: sort.order_by,
            }),
            {
                replace: true,
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleCheckboxChange = (id: number) => {
        let updatedIds = [...selectedTeacherIds];
        let updatedTeachers = [...selectedTeachers];

        if (updatedIds.includes(id)) {
            updatedIds = updatedIds.filter((tid) => tid !== id);
            updatedTeachers = updatedTeachers.filter((t) => t.id !== id);
        } else {
            const newTeacher = teachers.find((t) => t.id === id);
            if (newTeacher) {
                updatedIds.push(id);
                updatedTeachers.push(newTeacher);
            }
        }

        setSelectedTeacherIds(updatedIds);
        setSelectedTeachers(updatedTeachers);
        onSelectionChange(updatedIds, updatedTeachers);
    };

    const removeSelectedTeacher = (id: number) => {
        const updatedIds = selectedTeacherIds.filter((tid) => tid !== id);
        const updatedTeachers = selectedTeachers.filter((t) => t.id !== id);

        setSelectedTeacherIds(updatedIds);
        setSelectedTeachers(updatedTeachers);
        onSelectionChange(updatedIds, updatedTeachers);
    };

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        setSort((prev) => ({
            order_column: column,
            order_by: prev.order_column === column && prev.order_by === 'asc' ? 'desc' : 'asc',
        }));
    };

    const renderSortIcons = (column: string) => (
        <div className="relative inline-flex h-5 w-5">
            <a
                href="#"
                className={`absolute top-0 left-0 opacity-50 ${column === sort.order_column && sort.order_by === 'asc' ? 'active opacity-100' : ''}`}
                onClick={(e) => toggleColumnOrder(e, column)}
            >
                <img src={Images.UpArrow} alt="Up Sort" className="h-5 w-5" />
            </a>
            <a
                href="#"
                className={`absolute top-0 left-0 opacity-50 ${column === sort.order_column && sort.order_by === 'desc' ? 'active opacity-100' : ''}`}
                onClick={(e) => toggleColumnOrder(e, column)}
            >
                <img src={Images.DownArrow} alt="Down Sort" className="h-5 w-5" />
            </a>
        </div>
    );

    const renderTableHeaderField = (field: any, index: number, totalColumns: number) => (
        <th
            key={index}
            className={clsx('bg-primary text-primary-foreground font-teachers border-l border-[#666666] px-6 py-4 text-sm font-bold', {
                'rounded-tl-[16px] border-transparent': index === 0,
                'rounded-tr-[16px]': index === 2,
            })}
        >
            <div className="flex items-center justify-center gap-1">
                {field.name}
                {field.sort && renderSortIcons(field?.column_name)}
            </div>
        </th>
    );

    const renderPageHeader = () => {
        return (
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
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSearch();
                        }
                    }}
                    placeholder="Search name..."
                    className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0"
                />
                {value ? (
                    <button
                        type="button"
                        onClick={() => {
                            setValue('');
                            setLastSearched('');
                            searchRecord({
                                ...data,
                                search_keyword: '',
                            });

                            setTimeout(() => {
                                inputRef.current?.focus();
                            }, 50);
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
        );
    };

    const handleSearch = () => {
        const trimmed = value.trim();

        if (trimmed === '' || trimmed.length >= 1) {
            if (trimmed !== lastSearched) {
                setLastSearched(trimmed);
                searchRecord({
                    ...data,
                    search_keyword: trimmed,
                });

                setTimeout(() => {
                    inputRef.current?.focus();
                }, 50);
            }
        }
    };

    const renderTableBody = () => (
        <tbody>
            {loading ? (
                <tr className="border-t bg-white">
                    <td colSpan={3} className="px-6 py-4 text-center">
                        Loading...
                    </td>
                </tr>
            ) : teachers.length ? (
                teachers.map((teacher: any, index: number) => (
                    <tr key={index} className="border-t bg-white">
                        <td className="px-2 py-4">
                            <div className="flex items-center gap-4 pl-30">
                                <img
                                    src={teacher.profile_image || Images.TeacherCircleImage}
                                    alt={teacher.teacher_first_name}
                                    className="h-12 w-12 rounded-full object-cover"
                                />
                                <span className="flex justify-start font-medium text-gray-900">
                                    {teacher.teacher_first_name} {teacher.teacher_last_name}
                                </span>
                            </div>
                        </td>
                        <td className="px-6 py-4" align="center">
                            {teacher.grades.map((c: any, index: number) => (
                                <span key={index} className="mx-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                                    {c.grade_name}
                                </span>
                            ))}
                        </td>
                        <td className="px-6 py-4" align="center">
                            <Checkbox
                                checked={selectedTeacherIds.includes(teacher.id)}
                                onCheckedChange={() => handleCheckboxChange(teacher.id)}
                                className="border-black"
                            />
                        </td>
                    </tr>
                ))
            ) : (
                <tr className="border-t bg-white">
                    <td colSpan={3} className="px-6 py-4 text-center">
                        No record found
                    </td>
                </tr>
            )}
        </tbody>
    );

    return (
        <div className="border-box mt-6 bg-white">
            <div className="relative bg-white">
                <div className="mb-6 flex flex-col items-center justify-between rounded-3xl bg-[#1481DC17] p-6 md:flex-row">
                    <h2 className="mb-2 flex text-[1.25rem] font-medium text-[#1481DC] md:mb-0">Select Teachers</h2>
                    {renderPageHeader()}
                </div>

                {selectedTeachers.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-4 px-6">
                        {selectedTeachers.map((teacher) => (
                            <div key={teacher.id} className="relative flex flex-col items-center">
                                <img
                                    src={teacher.profile_image || Images.TeacherCircleImage}
                                    alt={teacher.teacher_first_name}
                                    className="h-14 w-14 rounded-full border border-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeSelectedTeacher(teacher.id)}
                                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-black shadow"
                                >
                                    <X size={12} />
                                </button>
                                <span className="mt-1 text-center text-xs">
                                    {teacher.teacher_first_name} {teacher.teacher_last_name}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-sm text-gray-700 rtl:text-right">
                        <thead>
                            <tr>{tableFields.map(renderTableHeaderField)}</tr>
                        </thead>
                        {renderTableBody()}
                    </table>
                </div>
            </div>
        </div>
    );
}
