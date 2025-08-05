import { Head, Link, router, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import Pagination from '@/components/ui/pagination';
import { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Modal from '@/components/modal';
import ToggleSwitch from '@/components/toogle-switch';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';
import axios from 'axios';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Students',
        href: '/admin/student',
    },
];

const tableFields = [
    {
        name: "ID",
        sort: true,
        column_name: "id",
    },
    {
        name: "Students Name",
        sort: true,
        column_name: "student_first_name",
    },
    {
        name: "Grade",
        sort: true,
        column_name: "grade_id",
    },
    {
        name: "School Name",
        sort: true,
        column_name: "school_id",
    },
    {
        name: "Status",
        sort: true,
        column_name: "is_active",
    },
    {
        name: "Archived",
        sort: true,
        column_name: "is_archived",
    },
    {
        name: "Actions",
    },
];
export default function List({
    students,
    schools,
    grades,
    options,
    success,
    error,
    uid
}: {
    students?: any;
    schools?: any;
    grades?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
        search_keyword: options?.search_keyword ?? "",
        filter: options?.filter ?? "",
        school_id: options?.school_id ?? "",
        grade_name: options?.grade_name ?? "",
        class_name: options?.class_name ?? ""
    });

    const [allGrades] = useState<any[]>(grades.map((grade: any) => ({
        value: grade.grade_name,
        label: grade.grade_name,
    })));

    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    var [gradeOptions, setGradeOptions] = useState<any[]>(allGrades || []);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);

    const toggleStudentStatus = (id: number, newStatus: boolean) => {
        setSelectedStudent({ id, newStatus });
        setShowConfirm(true);
    };

    const toggleStudentArchive = (id: number, newStatus: boolean) => {
        setSelectedStudent({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const schoolOptions = schools.map((school: any) => ({
        value: school.id,
        label: `${school.school_name} - ${school.school_id}`,
    }));

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("admin.student.index", params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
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
                    <Link href={route('admin.student.show', { id: student.id })} >View</Link>
                </Button>
                {student.source==='Normal' && (
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.student.edit', { id: student.id })}>Edit</Link>
                </Button>
                )}
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" asChild>
                    <Link href={route('admin.student.create')} >Add Student</Link>
                </Button>
                <Button asChild>
                    <Link href={route('admin.student.create-multiple')}>Add Multiple Student</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {student?.student_id ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {(student?.student_first_name ?? '') + ' ' + (student?.student_last_name ?? '')}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8] font-teachers">
                    <span
                        key={index}
                        className="bg-[#E0E0EB] text-[#666666] px-3 py-1 mx-1 rounded-full text-sm font-normal"
                    >
                        {(student?.grade?.grade_name ?? '')}
                    </span>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {student?.school?.school_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={student?.is_active}
                        onChange={(value) => toggleStudentStatus(student.id, value)}
                    />
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={student?.is_archived}
                        onChange={(value) => toggleStudentArchive(student.id, value)}
                    />
                </td>
                <td className="px-6 py-5 border-l">{renderActions(student)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {students.data.length !== 0 ? (
                    students.data.map((student: any, index: number) => renderOneField(student, index))
                ) : (
                    <tr className="bg-white border-t boder-light-shade">
                        <td className="px-6 py-4" colSpan={7} align='center'>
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

    const fetchGradesBySchool = async (schoolId: string) => {
        if (!schoolId) {
            setGradeOptions(allGrades);
            return;
        }

        try {
            const response = await axios.get(route('admin.grade.by-school', { school: schoolId }));
            setGradeOptions(response.data.grades.map((grade: any) => ({
                value: grade.grade_name,
                label: grade.grade_name,
            })));
        } catch (error) {
            console.error("Failed to fetch grades", error);
            setGradeOptions([]);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Students" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex-row sm:flex flex-col justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Students</h2>
                {renderAddOptions()}
            </div>
            <div>
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex-row sm:flex flex-col gap-4 justify-between items-center p-6">
                        {renderPageHeader()}
                        <div className='flex gap-4 md:mt-0 mt-4'>
                            <div className="lg:w-[180px] md:w-[120px]">
                                <Select2
                                    placeholder="SCHOOL"
                                    value={
                                        schoolOptions.find((opt: any) => String(opt.value) === String(data.school_id)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("school_id", value);
                                        setData("grade_name", '');
                                        searchRecord({
                                            ...data,
                                            school_id: value,
                                        });
                                        fetchGradesBySchool(value);
                                    }}
                                    options={schoolOptions}
                                    isClearable
                                />
                            </div>

                            <div className="lg:w-[180px] md:w-[120px]">
                                <Select2
                                    placeholder="GRADE"
                                    value={
                                        gradeOptions.find((opt: any) => String(opt.value) === String(data.grade_name)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("grade_name", value);
                                        searchRecord({
                                            ...data,
                                            grade_name: value,
                                        });
                                    }}
                                    options={gradeOptions}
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
                <Pagination links={students.links} />
            </div>

            {/* Confirmation Modal for Status Change */}
            {showConfirm && selectedStudent && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title={`Are you sure you want to ${selectedStudent.newStatus ? 'active' : 'inactive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirm(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.student.change-status', { id: selectedStudent.id }), {
                                        is_active: selectedStudent.newStatus,
                                    });
                                    setShowConfirm(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}

            {/* Confirmation Modal for Archive Change */}
            {showConfirmArchive && selectedStudent && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedStudent.newStatus ? 'archive' : 'unarchive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirmArchive(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.student.change-archive', { id: selectedStudent.id }), {
                                        is_archived: selectedStudent.newStatus,
                                    });
                                    setShowConfirmArchive(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}
        </AppLayout>
    );
}
