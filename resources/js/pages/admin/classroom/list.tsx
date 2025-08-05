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
import { Select, SelectTrigger, SelectContent, SelectValue, SelectItem } from '@/components/ui/select';
import Select2 from '@/components/ui/select2';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Classes',
        href: '/admin/class',
    },
];

const tableFields = [
    {
        name: "Class Name",
        sort: true,
        column_name: "class_name",
    },
    {
        name: "Grade",
        sort: true,
        column_name: "grade_name",
    },
    {
        name: "School Name",
        sort: true,
        column_name: "school_name",
    },
    {
        name: "Teachers",
        sort: true,
        column_name: "teacher_first_name",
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
    classes,
    schools,
    grades,
    classrooms,
    options,
    success,
    error,
    uid
}: {
    classes?: any;
    schools?: any;
    grades?: any;
    classrooms?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    console.log("classes", classes)
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
        search_keyword: options?.search_keyword ?? "",
        filter: options?.filter ?? "",
        school_id: options?.school_id ?? "",
        grade_name: options?.grade_name ?? "",
        classroom_name: options?.classroom_name ?? "",
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedClass, setSelectedClass] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);

    const toggleClassStatus = (id: number, newStatus: boolean) => {
        setSelectedClass({ id, newStatus });
        setShowConfirm(true);
    };

    const toggleClassArchive = (id: number, newStatus: boolean) => {        
        setSelectedClass({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const schoolOptions = schools?.map((school: any) => ({
        value: school.id,
        label: `${school.school_name} - ${school.school_id}`,
    }));

    const gradeOptions = grades?.map((grade: any) => ({
        value: grade.grade_name,
        label: `${grade.grade_name}`,
    }));

    const classOptions = classrooms?.map((classroom: any) => ({
        value: classroom.class_name,
        label: `${classroom.class_name}`,
    }));

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("admin.class.index", params), {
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

    const renderActions = (classroom: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.class.show', { id: classroom.id })} >View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.class.edit', { id: classroom.id })}>Edit</Link>
                </Button>
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" asChild>
                    <Link href={route('admin.class.create')} >Add Class</Link>
                </Button>
                <Button asChild>
                    <Link href={route('admin.class.create-multiple')}>Add Multiple Classes</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (classroom: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {classroom?.class_name}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8]  font-teachers">
                    {classroom?.grade?.grade_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {classroom?.school?.school_name ?? ''}
                </td>
                <td className="px-2 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {classroom?.teachers?.map((t: any, index: number) => (
                        <span
                            key={index}
                            className="block px-3 py-1 mx-1 rounded-full text-sm font-normal"
                        >
                            {(t?.teacher_first_name ?? '') + ' ' + (t?.teacher_last_name ?? '')}
                        </span>
                    ))}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={classroom?.is_active}
                        onChange={(value) => toggleClassStatus(classroom?.id, value)}
                    />
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={classroom?.is_archived}
                        onChange={(value) => toggleClassArchive(classroom.id, value)}                        
                    />
                </td>
                <td className="px-6 py-5 border-l">{renderActions(classroom)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {classes.data.length !== 0 ? (
                    classes.data.map((classroom: any, index: number) => renderOneField(classroom, index))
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
                    placeholder="Search by class name..."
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
        console.log("value =>", value)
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
            <Head title="Classes" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex-row sm:flex flex-col justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Classes</h2>
                {renderAddOptions()}
            </div>
            <div>
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex-row sm:flex flex-col justify-between items-center p-6">
                        {renderPageHeader()}
                        <div className='flex gap-2 md:mt-0 mt-4'>
                            <div className="lg:w-[180px] w-[100px]">
                                <Select2
                                    placeholder="School"
                                    value={
                                        schoolOptions.find((opt: any) => String(opt.value) === String(data.school_id)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("school_id", value);
                                        searchRecord({
                                            ...data,
                                            school_id: value,
                                        });
                                    }}
                                    options={schoolOptions}
                                    isClearable
                                />
                            </div>

                            <div className="lg:w-[180px] w-[100px]">
                                <Select2
                                    placeholder="Grade"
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

                            <div className="lg:w-[180px] w-[100px]">
                                <Select2
                                    placeholder="Classroom"
                                    value={
                                        classOptions.find((opt: any) => String(opt.value) === String(data.classroom_name)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("classroom_name", value);
                                        searchRecord({
                                            ...data,
                                            classroom_name: value,
                                        });
                                    }}
                                    options={classOptions}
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
                <Pagination links={classes.links} />
            </div>

            {/* Confirmation Modal for Status Change */}
            {showConfirm && selectedClass && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title={`Are you sure you want to ${selectedClass.newStatus ? 'active' : 'inactive'} this?`}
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
                                    router.post(route('admin.class.change-status', { id: selectedClass.id }), {
                                        is_active: selectedClass.newStatus,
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
            {showConfirmArchive && selectedClass && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedClass.newStatus ? 'archive' : 'unarchive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => selectedClass(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.class.change-archive', { id: selectedClass.id }), {
                                        is_archived: selectedClass.newStatus,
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
