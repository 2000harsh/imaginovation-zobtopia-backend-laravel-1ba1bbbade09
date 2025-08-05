import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import ProgressClass from '@/components/classProgress/classProgress';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import Pagination from '@/components/ui/pagination';
import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Mission Progress', href: route('teacher.class-progress.index') }];


const tableFields = [
    {
        name: "Image",
        sort: false,
        column_name: "id",
    },
    {
        name: "Mission Name",
        sort: true,
        column_name: "mission_name",
    },
    {
        name: "Status",
        sort: true,
        column_name: "status",
    },
    {
        name: "Assgined To",
        sort: true,
        column_name: "school_name",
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

export default function MissionProgress({
    missions,
    missionStatus,
    grades,
    options,
    success,
    error,
    uid
}: {
    missions?: any;
    missionStatus?: any;
    grades?: any;
    options?: any;
    success?: string,
    error?: string,
    uid?: string
}) {
    const tabs = [
        { name: 'Class Progress', route: 'teacher.class-progress.index' },
        { name: 'Mission Progress', route: 'teacher.class-progress.misison-progress' },
    ];
    const [activeTab, setActiveTab] = useState(1);
    const page = usePage();
    const { auth } = page.props as any;
    const teacher = auth.teacher;
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
        search_keyword: options?.search_keyword ?? "",
        filter: options?.filter ?? "",
        grade_name: teacher?.grade_id ?? "",
        status: options?.status ?? "",
    });
    const [allGrades] = useState<any[]>(grades?.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    })));

    const statusMap: Record<string, { label: string; color: string }> = {
        completed: { label: 'Completed', color: 'text-green-600' },
        pending: { label: 'Not Started', color: 'text-gray-500' },
        in_progress: { label: 'In Progress', color: 'text-yellow-500' },
    };

    const [allStatus] = useState<any[]>(
        Object.entries(missionStatus).map(([key, value]) => ({
            value: key,
            label: value,
        }))
    );
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    var [gradeOptions, setGradeOptions] = useState<any[]>(allGrades || []);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const currentRoute = route().current();
        if (currentRoute === 'teacher.class-progress.chart') setActiveTab(0);
        else if (currentRoute === 'teacher.class-progress.index') setActiveTab(1);
    }, []);

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("teacher.class-progress.misison-progress", params));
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

    const renderActions = (mission: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('teacher.class-progress.show', { id: mission?.id })} >View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('teacher.class-progress.edit', { id: mission?.id })}>Edit</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (mission: any, index: number) => {
        const statusInfo = statusMap[mission?.status] ?? { label: 'Unknown', color: 'text-gray-400' };
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-2 py-2 text-sm font-normal font-teachers">
                    <img
                        src={mission?.image ?? ''}
                        alt="Mission"
                        className="w-20 rounded-[12px]"
                    />
                </td>
                <td className="px-6 py-5 text-start text-sm font-normal w-md font-teachers">
                    <span className='text-black text-[16px]'>{mission?.stage_name ?? ''}</span><br />
                    <span className='text-black text-[16px] font-semibold'>{mission?.mission_name ?? ''}</span>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8] font-teachers">

                    <span
                        className={clsx('mx-1 rounded-full px-4 py-2 text-sm', {
                            'bg-green-100 text-green-800': mission.status === 'completed',
                            'border border-gray-300 bg-[#F5F5F5] text-gray-700': mission.status === 'pending' || mission.status === 'Pending',
                            'bg-orange-100 text-orange-800': mission.status === 'in_progress',
                        })}
                    >
                        {mission.status === 'pending' ? 'Not Started' : (mission.status === 'in_progress' ? 'In Progress' : 'Completed' )}
                    </span>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8] font-teachers">
                    {mission?.group?.students.length ?? 0}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {mission?.average_score ?? 0}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(mission)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {missions?.data?.length !== 0 ? (
                    missions?.data?.map((mission: any, index: number) => renderOneField(mission, index))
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
            <Head title="Mission Progress" />
            <div>
                {renderDeleteModal()}
                <div className="relative bg-white border-4 rounded-3xl overflow-hidden">
                    <div className="rounded-3xl bg-white p-4">
                        {/* Tab headers */}
                        <div className="overflow-x-auto border-b border-gray-200">
                            <div className="flex min-w-max sm:justify-start">
                                {tabs.map((tab, index) => (
                                    <button
                                        key={tab.name}
                                        onClick={() => {
                                            router.visit(route(tab.route));
                                        }}
                                        className={clsx(
                                            'relative px-3 py-2 text-sm font-medium whitespace-nowrap text-gray-600 transition-all sm:px-4 sm:text-base',
                                            activeTab === index && 'font-semibold text-orange-600',
                                        )}
                                    >
                                        {tab.name}
                                        {activeTab === index && (
                                            <div className="absolute bottom-0 left-1/2 h-1 w-full -translate-x-1/2 rounded-full bg-orange-600" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex-row sm:flex flex-col gap-4 justify-between items-center p-6">
                        {renderPageHeader()}
                        <div className='flex gap-4 md:mt-0 mt-4'>
                            <div className="w-[180px]">
                                <Select2
                                    placeholder="grade"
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

                            <div className="w-[180px]">
                                <Select2
                                    placeholder="STATUS"
                                    value={
                                        allStatus.find((opt: any) => String(opt.value) === String(data.status)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("status", value);
                                        searchRecord({
                                            ...data,
                                            status: value,
                                        });
                                    }}
                                    options={allStatus}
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
                <Pagination links={missions.links} />
            </div>
        </AppLayout>
    );
}
