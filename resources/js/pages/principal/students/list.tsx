import { Head, Link, router, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';
import DateRangeDropdown from '@/components/ui/date-range-picker';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Students',
        href: '/principal/manage-student',
    },
];

const tableFields = [
    {
        name: "Students Name",
        sort: true,
        column_name: "student_first_name",
    },
    {
        name: "Grade",
        sort: true,
        column_name: "grade_name",
    },
    {
        name: "Weekly Avg. Minutes",
        sort: true,
        column_name: "total_minutes",
    },
    {
        name: "Mission Completed",
        sort: true,
        column_name: "mission_completed",
    },
    {
        name: "Mission Passed",
        sort: true,
        column_name: "mission_passed",
    },
    {
        name: "Average Score",
        sort: true,
        column_name: "average_score",
    },
    {
        name: "Actions",
    },
];
export default function List({
    students,
    grades,
    performances,
    options,
    success,
    error,
    uid,
}: {
    students?: any;
    grades?: any;
    performances?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        start_date: options?.start_date ?? '',
        end_date: options?.end_date ?? '',
        search_keyword: options?.search_keyword ?? '',
        performance: options?.performance ?? '',
        grade_id: options?.grade_id ?? ''
    });

    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const gradeOptions = grades.map((grade: any) => ({
        value: grade.id,
        label: `${grade.grade_name}`,
    }));

    const performanceOptions = performances?.map((performance: any) => ({
        value: performance,
        label: performance.charAt(0).toUpperCase() + performance.slice(1)
    })) || [];


    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("principal.student.index", params));
    };

    const renderSortIcons = (columnName: string) => {
        return (
            <div className="inline-flex relative w-5 h-5">
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === data.order_column && data.order_by === "asc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5" />
                </a>
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === data.order_column && data.order_by === "desc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5" />
                </a>
            </div>
        );
    };

    const renderTableHeaderField = (field: any, index: number) => {
        return (
            <th className="px-6 py-4 bg-gray-50 text-sm font-bold bg-primary text-primary-foreground font-teachers border-l border-[#666666] " key={index}>
                <div className="flex items-center justify-center gap-1">
                    {field.name}
                    {field.sort && renderSortIcons(field?.column_name)}
                </div>
            </th>
        );
    };

    const renderTableHeader = () => {
        return (
            <thead className='text-center'>
                <tr>
                    {tableFields.map((field, index) =>
                        renderTableHeaderField(field, index),
                    )}
                </tr>
            </thead>
        );
    };

    const renderActions = (student: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('principal.student.view', { id: student?.student_id })} >View</Link>
                </Button>
            </div>
        )
    };

    const renderPrintOption = () => {
        return (
            <div className="flex justify-end space-x-2">
                <Button variant="secondary" asChild>
                    <Link href={route('principal.manage-student.create')} >Print</Link>
                </Button>
                <Button asChild>
                    <Link href={route('principal.manage-student.create-multiple')}>Download</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    <div className='flex items-center gap-4 pl-5'>
                        <div className="relative h-[2.8rem] w-[2.8rem] overflow-hidden rounded-full bg-[#FFD196] border border-1 border-b-3 border-r-3 border-[#F17B00]">
                                                            <img
                                                                src={student.profile_image || Images.studentAvatar}
                                                                alt={student.student_first_name}
                                                                className="absolute top-2 left-0 w-full h-auto scale-130 object-cover object-top"
                                                            />
                                                        </div>
                    <span>{(student?.student_first_name ?? '') + ' ' + (student?.student_last_name ?? '')}</span>
                    </div>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8]  font-teachers">
                    {student?.grade_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {(student?.total_minutes ?? '') + (student?.total_minutes > 0 ? (student?.total_minutes > 1 ? ' minutes' : ' minute') : '')}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {student?.missions_completed ?? 0}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {student?.missions_passed ?? 0}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {(student?.average_score ?? 0) + (student?.average_score > 0 ? '%' : '')}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(student)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        const uniqueStudents = students?.data?.reduce((acc: any[], current: any) => {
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
                    <tr className="bg-white border-t border-light-shade">
                        <td className="px-6 py-4" colSpan={tableFields?.length} align="center">
                            No record found
                        </td>
                    </tr>
                )}
            </tbody>
        );
    };

    const renderPageHeader = () => {
        return (
            <div className="relative flex items-center justify-end border-1 border-black h-13 rounded-full px-5 w-2xs">
                <Input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => {
                        const newValue = e.target.value;
                        setValue(newValue);

                        // 🔄 If input is cleared, reset the search
                        if (newValue.trim() === '') {
                            setLastSearched('');
                            searchRecord({
                                ...data,
                                search_keyword: '',
                            });
                        }
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSearch();
                        }
                    }}
                    onBlur={handleSearch}
                    placeholder="Search by student name..."
                    className="font-teachers text-base font-medium text-[#767D89] border-0 shadow-none focus:shadow-none focus-visible:shadow-none focus:ring-0 focus-visible:ring-0 h-full"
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
                        <svg className="h-4 w-4 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                ) : (
                    <div className="flex items-center pl-3 pointer-events-none">
                        <img src={Images.Search} alt="Search" className="h-5 w-5 object-contain" />
                    </div>
                )}
            </div>
        );
    };

    const renderDeleteModal = () => {
        return (
            <Modal
                icon={Images.blackTrash}
                isOpen={showConfirm}
                onClose={() => {
                    setShowConfirm(false);
                    setSelectedStudent(null);
                }}
                title="Are you sure you want to delete this ?"
                type="warning"
                actions={
                    <>


                        <Button
                            variant="secondary"
                            className="px-16"
                            onClick={() => {
                                setShowConfirm(false);
                                setSelectedStudent(null);
                            }}
                        >
                            Cancel
                        </Button>
                        <Button className="px-16">
                            <Link
                                href={showConfirm ? route('principal.manage-student.destroy', { manage_student: selectedStudent?.id ?? null }) : ''}
                                onClick={() => {
                                    setShowConfirm(false);
                                    setSelectedStudent(null);
                                }}
                                method="delete"
                                as="button"
                            >
                                Delete
                            </Link>
                        </Button>
                    </>
                }
            />
        )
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
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Students" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-[1.375rem] font-medium text-[#050506]">Students</h2>
                {renderPrintOption()}
            </div>
            <div>
                {renderDeleteModal()}
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex gap-4 justify-between items-center p-6">

                        {renderPageHeader()}
                        <div className='flex gap-4'>
                            <DateRangeDropdown
                                onChange={({ start, end }) => {
                                    setData("start_date", start);
                                    setData("end_date", end);
                                    searchRecord({
                                        ...data,
                                        start_date: start,
                                        end_date: end,
                                    });
                                }}
                            />
                            <div className="w-[180px]">
                                <Select2
                                    placeholder="Grade"
                                    value={
                                        gradeOptions.find((opt: any) => String(opt.value) === String(data.grade_id)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("grade_id", value);
                                        searchRecord({
                                            ...data,
                                            grade_id: value,
                                        });
                                    }}
                                    options={gradeOptions}
                                    isClearable
                                />
                            </div>
                            <div className="w-[180px]">
                                <Select2
                                    placeholder="Performance"
                                    value={performanceOptions.find(opt => opt.value === data.performance) || null}
                                    onChange={(selected: any) => {
                                        setData("performance", selected.value);
                                        searchRecord({
                                            ...data,
                                            performance: selected.value,
                                        });
                                    }}
                                    options={performanceOptions}
                                    isClearable
                                />
                            </div>
                        </div>


                    </div>
                    <div className="overflow-auto">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-700">
                            {renderTableHeader()}
                            {renderTableBody()}
                        </table>
                    </div>
                </div>
                {/* <Pagination links={students.links} /> */}
            </div>
        </AppLayout>
    );
}
