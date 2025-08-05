import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { X } from 'lucide-react';
import { useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Classes',
        href: '/admin/class',
    },
    {
        title: 'Class Detail',
        href: '/admin/class/',
    },
];

const tableFields = [
    {
        name: 'Student Name',
        sort: true,
        column_name: 'student_first_name',
    },
    {
        name: 'School Name',
        sort: false,
        column_name: 'school_name',
    },
    {
        name: 'Grade',
        sort: false,
        column_name: 'grade',
    },
    {
        name: 'Class',
        sort: false,
        column_name: 'classes',
    },
    {
        name: 'Actions',
    },
];

export default function View(
    {
        classroom,
        success,
        error,
        uid,
        options
    }: {
        classroom?: any;
        success?: any;
        error?: any;
        uid?: any;
        options?: any
    }) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: options?.search_keyword ?? '',
        filter: options?.filter ?? '',
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRecord = (params: any) => {
        router.get(route('admin.class.show', params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const renderSortIcons = (student: string) => {
        return (
            <div className="inline-flex relative w-5 h-5">
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${student === data.order_column && data.order_by === "asc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, student)}
                >
                    <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5"/>
                </a>
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${student === data.order_column && data.order_by === "desc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, student)}
                >
                    <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5"/>
                </a>
            </div>
        );
    };

    const renderEditOptions = () => {
        return (
            <Button asChild>
                <Link href={route('admin.class.edit', { id: classroom.id })}>Edit Class</Link>
            </Button>
        );
    };

    const renderActions = (student: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.student.show', { id: student.id })} >View</Link>
                </Button>
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2">
                <Button asChild>
                    <Link href={route('admin.student.create')}>Add New Student</Link>
                </Button>
            </div>
        );
    };

    const renderTableHeaderField = (field: any, index: number) => {
        const isFirst = index === 0;
        const isLast = index === 4;

        const className = `
          px-6 py-4 bg-gray-50 text-sm font-bold bg-primary text-primary-foreground
          ${isFirst ? 'rounded-tl-[20px]' : ''}
          ${isLast ? 'rounded-tr-[20px]' : ''}
        `;

        return (
            <th key={index} className={className.trim()}>
                {field.name}
                {field.sort && renderSortIcons(field?.column_name)}
            </th>
        );
    };

    const renderTableHeader = () => {
        return (
            <thead>
                <tr>{tableFields.map((field, index) => renderTableHeaderField(field, index))}</tr>
            </thead>
        );
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md">
                    {(student?.student_first_name ?? '')+ ' ' + (student?.student_last_name ?? '')}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l">
                    { student?.school?.school_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l">
                    {(student?.classroom?.grade?.grade_name ?? '')}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l">
                    { classroom?.class_name ?? ''}
                </td>
                <td className="px-6 py-5 border-l">
                    {renderActions(student)}
                    </td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody>
                {classroom.students.length !== 0 ? (
                    classroom.students.map((student: any, index: number) => renderOneField(student, index))
                ) : (
                    <tr className="boder-light-shade border-t bg-white">
                        <td className="px-6 py-4" colSpan={7} align="center">
                            No record found
                        </td>
                    </tr>
                )}
            </tbody>
        );
    };

    const renderPageHeader = () => {
        const handleSearch = () => {
            const trimmed = value.trim();

            if (trimmed === '' || trimmed.length >= 3) {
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
            <div className="relative flex h-13 w-2xs items-center justify-end rounded-full bg-white px-5">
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
                    placeholder="Search by Students..."
                    className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0 focus-visible:shadow-none focus-visible:ring-0"
                />

                {value ? (
                    <button type="button" onClick={() => setValue('')} className="absolute inset-y-0 right-0 flex items-center pr-3">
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

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Class Detail" />
            <div className="border-box relative mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">Class Detail</h2>
                {renderEditOptions()}
            </div>
            <div>
                <form className="space-y-6">
                    <div className="border-box rounded-3xl border-4 bg-white p-6">
                        <div className="mb-6 flex items-center justify-between gap-4">
                            <h2 className="text-2xl font-bold tracking-tight text-gray-900">{'Grade ' + classroom?.grade?.grade_name + ' | Class ' + classroom?.class_name } </h2>
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">{classroom?.grade?.grade_name}</span>
                                <span className="text-[14px] leading-6">Associated Grade</span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">{classroom?.class_name}</span>
                                <span className="text-[14px] leading-6">Associated Class</span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">{classroom?.school?.school_name}</span>
                                <span className="text-[14px] leading-6">School Name</span>
                            </div>
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">
                                    {(classroom?.teacher?.teacher_first_name ?? '') + ' ' + (classroom?.teacher?.teacher_last_name ?? '')}
                                </span>
                                <span className="text-[14px] leading-6">Assigned Teacher</span>
                            </div>{' '}
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">{classroom?.students.length}</span>
                                <span className="text-[14px] leading-6">Total Students</span>
                            </div>{' '}
                            <div className="flex flex-col items-center justify-between rounded-[24px] border-[2px] bg-[#F0F0F5] p-4">
                                <span className="text-[16px] leading-7 font-bold text-black">{classroom?.is_active ? 'Active' : 'In-active'}</span>
                                <span className="text-[14px] leading-6">Status</span>
                            </div>
                        </div>
                    </div>
                </form>
                <div className="border-box mt-6 rounded-3xl border-4 bg-white p-6">
                    <div className="relative bg-white">
                        <div className="mb-6 flex items-center justify-between rounded-3xl">
                            <h2 className="text-2xl font-semibold text-gray-800">Students List</h2>
                            {renderAddOptions()}
                        </div>
                        <div className="mb-6 flex-row sm:flex gap-4 flex-col items-center justify-between rounded-3xl bg-[#1481DC17] p-6">
                            <h2 className="text-[20px] lg:text-left text-center lg:mb-0 mb-4 font-semibold text-[#1481DC]">Students In This Class</h2>
                            {renderPageHeader()}
                        </div>

                        <div className="w-full overflow-x-auto">
                            <div className="flex w-fit gap-4 p-4">
                                {classroom?.students?.map((student: any, index: number) => (
                                    <div key={index} className="relative flex w-[70px] shrink-0 flex-col items-center" onClick={() => router.visit(route('admin.student.index'))}>
                                        <div className="relative">
                                            <img
                                                src={Images.AvatarAlexJohnson}
                                                alt="Alex Johnson"
                                                className="h-14 w-14 rounded-full border border-gray-400"
                                            />
                                            <button className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-black shadow">
                                                <X size={12} />
                                            </button>
                                        </div>
                                        <span className="mt-1 text-center text-xs">{(student.student_first_name ?? '') + ' ' + (student.student_last_name ?? '')}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="overflow-auto">
                            <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
                                {renderTableHeader()}
                                {renderTableBody()}
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
