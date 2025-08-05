import Images from '@/themes';
import { Link, router, useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import ToggleSwitch from '../toogle-switch';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import Select2 from '../ui/select2';

const tableFields = [
    {
        name: 'Image',
        sort: true,
        column_name: 'class_name',
    },
    {
        name: 'Mission Name',
        sort: true,
        column_name: 'grade_name',
    },
    {
        name: 'Status',
        sort: true,
        column_name: 'school_name',
    },
    {
        name: 'Assign To',
        sort: true,
        column_name: 'teacher_first_name',
    },
    {
        name: 'Average Score',
        sort: true,
        column_name: 'is_active',
    },
    {
        name: 'Actions',
    },
];

const MissionProgress = ({
    classes,
    schools,
    grades,
    classrooms,
    options,
    success,
    error,
    uid,
}: {
    classes?: any;
    schools?: any;
    grades?: any;
    classrooms?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) => {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: options?.search_keyword ?? '',
        filter: options?.filter ?? '',
        school_id: options?.school_id ?? '',
        grade_name: options?.grade_name ?? '',
        classroom_name: options?.classroom_name ?? '',
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const inputRef = useRef<HTMLInputElement>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [selectedClass, setSelectedClass] = useState<any>(null);

    const searchRecord = (params: any) => {
        router.get(route('admin.mission.index', params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const toggleClassStatus = (id: number, newStatus: boolean) => {
        setSelectedClass({ id, newStatus });
        setShowConfirm(true);
    };

    const toggleClassArchive = (id: number, newStatus: boolean) => {
        setSelectedClass({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const renderPageHeader = () => {
        return (
            <div className="relative flex h-13 w-2xs items-center justify-end rounded-full border-1 border-black px-5">
                <Input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => {
                        const newValue = e.target.value;
                        // setValue(newValue);
                        if (newValue.trim() === '') {
                            setLastSearched('');
                            searchRecord({
                                // ...data,
                                search_keyword: '',
                            });
                        }
                    }}
                    // onKeyDown={(e) => {
                    //     if (e.key === 'Enter') {
                    //         handleSearch();
                    //     }
                    // }}
                    // onBlur={handleSearch}
                    placeholder="Search by mission name..."
                    className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0 focus-visible:shadow-none focus-visible:ring-0"
                />

                {value ? (
                    <button
                        type="button"
                        onClick={() => {
                            // setValue('');
                            setLastSearched('');
                            searchRecord({
                                // ...data,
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
        // const orderBy = options.order_by === "asc" ? "desc" : "asc";

        // setData({ ...data, order_column: column, order_by: orderBy });
        // searchRecord({ ...data, order_column: column, order_by: orderBy });
    };
    const renderTableBody = () => {
        return (
            <tbody className="text-center">
                {/* {classes.data.length !== 0 ? (
                    classes.data.map((classroom: any, index: number) => renderOneField(classroom, index))
                ) : ( */}
                <tr className="boder-light-shade border-t bg-white">
                    <td className="px-6 py-4" colSpan={7} align="center">
                        No record found
                    </td>
                </tr>
                {/* )} */}
            </tbody>
        );
    };

    const renderActions = (classroom: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 px-4 py-2" asChild>
                    <Link href={route('admin.class.show', { id: classroom.id })}>View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 px-4 py-2" asChild>
                    <Link href={route('admin.class.edit', { id: classroom.id })}>Edit</Link>
                </Button>
            </div>
        );
    };

    const renderOneField = (classroom: any, index: number) => {
        return (
            <tr className="border-light-shade border-t bg-white" key={index}>
                <td className="font-teachers w-md px-6 py-5 text-sm font-normal">{classroom?.class_name}</td>
                <td className="font-teachers w-sm border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">{classroom?.grade?.grade_name ?? ''}</td>
                <td className="font-teachers w-xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">{classroom?.school?.school_name ?? ''}</td>
                <td className="font-teachers w-3xs border-l border-[#E3E5E8] px-2 py-5 text-sm font-normal">
                    {classroom?.teachers?.map((t: any, index: number) => (
                        <span key={index} className="mx-1 block rounded-full px-3 py-1 text-sm font-normal">
                            {(t?.teacher_first_name ?? '') + ' ' + (t?.teacher_last_name ?? '')}
                        </span>
                    ))}
                </td>
                <td className="w-3xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                    <ToggleSwitch enabled={classroom?.is_active} onChange={(value) => toggleClassStatus(classroom?.id, value)} />
                </td>
                <td className="w-3xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                    <ToggleSwitch enabled={classroom?.is_archived} onChange={(value) => toggleClassArchive(classroom.id, value)} />
                </td>
                <td className="border-l px-6 py-5">{renderActions(classroom)}</td>
            </tr>
        );
    };

    return (
        <div>
            <span className="font-semibold text-black">Mission Progress</span>
            <hr className='mt-2' />
            <div className="flex md:flex-row flex-col justify-between gap-4 my-4">
                {renderPageHeader()}
                <div className="flex gap-4 md:mt-0 mt-4">
                    <div className="w-[155px] lg:w-[180px]">
                        <Select2
                            placeholder="Categories"
                            // value={
                            //     statusOptions.find((opt: any) => opt.value === data.status) || null
                            // }
                            // onChange={(selected) => {
                            //     const value = selected?.value ?? "";
                            //     setData("status", value);
                            //     searchRecord({
                            //         ...data,
                            //         status: value,
                            //     });
                            // }}
                            // options={statusOptions}
                            isClearable
                        />
                    </div>
                    <div className="w-[155px] lg:w-[180px]">
                        <Select2
                            placeholder="Status"
                            // value={
                            //     statusOptions.find((opt: any) => opt.value === data.status) || null
                            // }
                            // onChange={(selected) => {
                            //     const value = selected?.value ?? "";
                            //     setData("status", value);
                            //     searchRecord({
                            //         ...data,
                            //         status: value,
                            //     });
                            // }}
                            // options={statusOptions}
                            isClearable
                        />
                    </div>
                </div>
            </div>
            <div className="overflow-auto">
                <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
                    {renderTableHeader()}
                    {renderTableBody()}
                </table>
            </div>
        </div>
    );
};

export default MissionProgress;
