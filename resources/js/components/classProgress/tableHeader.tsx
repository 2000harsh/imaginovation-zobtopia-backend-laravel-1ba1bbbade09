import Images from '@/themes';
import { Link, useForm } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import Select2 from '../ui/select2';

const tableFields = [
    {
        name: 'Student Name',
        sort: true,
        column_name: 'student_first_name',
    },
    {
        name: 'Weekly Average Minutes',
        sort: true,
        column_name: 'total_minutes',
    },
    {
        name: 'Mission Completed',
        sort: true,
        column_name: 'missions_completed',
    },
    {
        name: 'Mission Passed',
        sort: true,
        column_name: 'missions_passed',
    },
    {
        name: 'Average Score',
        sort: true,
        column_name: 'average_score',
    },
    {
        name: 'Actions',
    },
];

const TableHeader = ({ grades }: any) => {
    const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
    const [filters, setFiltes] = useState<any[]>([]);
    const { data, setData } = useForm({
        order_column: filters?.order_column ?? '',
        order_by: filters?.order_by ?? '',
        search_keyword: filters?.search_keyword ?? '',
        grade_id: filters?.grade_id ?? '',
    });

    const gradeOptions = grades?.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    }));

    useEffect(() => {
        axios
            .get(route('teacher.class-progress.class-students'), {
                params: data,
            })
            .then((response: any) => {
                setFilteredStudents(response?.data?.students);
                setFiltes(response?.data?.options);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [data]);
    const inputRef = useRef<HTMLInputElement>(null);

    const renderPageHeader = () => {
        return (
            <div className="relative flex h-13 w-2xs items-center justify-end rounded-full border-1 border-black px-5">
                <Input
                    ref={inputRef}
                    value={filters?.search_keyword}
                    onChange={(e) => {
                        const newValue = e.target.value;
                        if (newValue.trim() === '') {
                            setData('search_keyword', '');
                        }
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            setData('search_keyword', e.target.value);
                        }
                    }}
                    placeholder="Search student name..."
                    className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0 focus-visible:shadow-none focus-visible:ring-0"
                />

                {filters?.search_keyword ? (
                    <button
                        type="button"
                        onClick={() => {
                            setData('search_keyword', '');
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

    const renderTableHeader = () => {
        return (
            <thead className="text-center">
                <tr>{tableFields.map((field, index) => renderTableHeaderField(field, index))}</tr>
            </thead>
        );
    };
    const renderTableHeaderField = (field: any, index: number) => {
        return (
            <th
                className="bg-primary text-primary-foreground font-teachers border-l border-[#666666] bg-gray-50 px-6 py-4 text-sm font-bold"
                key={index}
            >
                <div className="flex items-center justify-center gap-1">
                    {field.name}
                    {field.sort && renderSortIcons(field?.column_name)}
                </div>
            </th>
        );
    };
    const renderSortIcons = (columnName: string) => {
        return (
            <div className="relative inline-flex h-5 w-5">
                <a
                    href="#"
                    className={`absolute top-0 left-0 opacity-50 ${columnName === data.order_column && data.order_by === 'asc' ? 'active opacity-100' : ''}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.UpArrow} alt="Up Sort" className="h-5 w-5" />
                </a>
                <a
                    href="#"
                    className={`absolute top-0 left-0 opacity-50 ${columnName === data.order_column && data.order_by === 'desc' ? 'active opacity-100' : ''}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.DownArrow} alt="Down Sort" className="h-5 w-5" />
                </a>
            </div>
        );
    };
    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = filters?.order_by === 'asc' ? 'desc' : 'asc';

        setData({ ...data, order_column: column, order_by: orderBy });
        // searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const renderTableBody = () => {
        const uniqueStudents = filteredStudents?.reduce((acc: any[], current: any) => {
            if (!acc.find((s) => s.student_id === current.student_id)) {
                acc.push(current);
            }
            return acc;
        }, []);

        return (
            <tbody className="text-center">
                {uniqueStudents && uniqueStudents.length !== 0 ? (
                    uniqueStudents.map((student: any, index: number) => renderOneField(student, index))
                ) : (
                    <tr className="border-light-shade border-t bg-white">
                        <td className="px-6 py-4" colSpan={tableFields?.length} align="center">
                            No record found
                        </td>
                    </tr>
                )}
            </tbody>
        );
    };

    const renderActions = (student: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('teacher.class-progress.class-students.show', { id: student?.student_id })} >View</Link>
                </Button>
            </div>
        );
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="border-light-shade border-t bg-white" key={index}>
                <td className="font-regular font-teachers w-md px-6 py-5 text-sm">
                    <div className="flex items-center gap-4 pl-5">
                        <div className="relative h-[2.8rem] w-[2.8rem] overflow-hidden rounded-full border border-1 border-r-3 border-b-3 border-[#F17B00] bg-[#FFD196]">
                            <img
                                src={student.profile_image || Images.studentAvatar}
                                alt={student.student_first_name}
                                className="absolute top-2 left-0 h-auto w-full scale-130 object-cover object-top"
                            />
                        </div>
                        {student?.student_first_name ?? ''} {student?.student_last_name ?? ''}
                    </div>
                </td>
                <td className="font-teachers w-sm border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">{student?.total_minutes ?? '-'}</td>
                <td className="font-teachers w-xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">{student?.missions_completed ?? '-'}</td>
                <td className="font-teachers w-3xs border-l border-[#E3E5E8] px-2 py-5 text-sm font-normal">{student?.missions_passed ?? '-'}</td>
                <td className="font-teachers w-3xs border-l border-[#E3E5E8] px-2 py-5 text-sm font-normal">{student?.average_score ?? '-'}</td>
                <td className="border-l px-6 py-5">{renderActions(student)}</td>
            </tr>
        );
    };

    return (
        <>
            <div className="flex items-center justify-between gap-4 p-4">
                {renderPageHeader()}
                <div className="flex gap-4">
                    <div className="w-[155px] lg:w-[180px]">
                        <Select2
                            placeholder="Grade"
                            value={gradeOptions.find((opt: any) => opt.value === data.grade_id) || null}
                            onChange={(selected) => {
                                const value = selected?.value ?? '';
                                setData('grade_id', value);
                            }}
                            options={gradeOptions}
                            isClearable
                        />
                    </div>
                </div>
            </div>
            <div className="overflow-auto">
                <table className="mb-4 w-full text-left text-sm text-gray-700 rtl:text-right">
                    {renderTableHeader()}
                    {renderTableBody()}
                </table>
            </div>
        </>
    );
};

export default TableHeader;
