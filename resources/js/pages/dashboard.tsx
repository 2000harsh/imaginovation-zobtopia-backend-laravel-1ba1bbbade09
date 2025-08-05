import ApexBarchart from '@/components/ui/ApexBarchart';
import ApexPiechart from '@/components/ui/ApexPiechart';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: '', href: '/dashboard' },
];

const tableFields = [
    { name: 'School Name', sort: true, column_name: 'school_name' },
    { name: 'Principal Name', sort: true, column_name: 'principal_first_name' },
    { name: 'Students', sort: true, column_name: 'students_count' },
    { name: 'Teachers', sort: true, column_name: 'teachers_count' },
    { name: 'Date Added', sort: false, column_name: 'contract_start_date' },
    { name: 'Status' },
];

export default function Dashboard({ dashboard, schools, options }: { dashboard?: any, schools?: any, options?: any }) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: options?.search_keyword ?? '',
        filter: options?.filter ?? '',
    });

    const [searchInput, setSearchInput] = useState(data.search_keyword);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const tableRef = useRef<HTMLTableElement>(null);

    const searchRecord = (params: any) => {
        router.get(route('admin.dashboard', params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                setTimeout(() => {
                    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
            },
        });
    };

    const handleSort = (e: React.MouseEvent, column: string) => {
        e.preventDefault();
        const orderBy = data.order_by === 'asc' ? 'desc' : 'asc';
        const updated = {
            order_column: column,
            order_by: orderBy,
            search_keyword: data.search_keyword,
            filter: data.filter,
        };
        setData(updated);
        searchRecord(updated);
    };

    const handleSearch = () => {
        const trimmed = searchInput.trim();
        if (trimmed === '' || trimmed.length >= 3) {
            if (trimmed !== lastSearched) {
                setLastSearched(trimmed);
                const params = {
                    order_column: data.order_column,
                    order_by: data.order_by,
                    search_keyword: trimmed,
                    filter: data.filter,
                };
                setData(params);
                searchRecord(params);
            }
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        //return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
        const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    const renderSortIcons = (column: string) => (
        <div className="inline-flex relative w-5 h-5">
            <a href="#" className={`absolute left-0 top-0 opacity-50 ${data.order_column === column && data.order_by === 'asc' ? 'opacity-100' : ''}`} onClick={(e) => handleSort(e, column)}>
                <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5" />
            </a>
            <a href="#" className={`absolute left-0 top-0 opacity-50 ${data.order_column === column && data.order_by === 'desc' ? 'opacity-100' : ''}`} onClick={(e) => handleSort(e, column)}>
                <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5" />
            </a>
        </div>
    );

    const renderTableHeader = () => (
        <thead className="text-center">
            <tr>
                {tableFields.map((field, i) => (
                    <th key={i} className="px-6 py-4 bg-gray-50 text-sm font-bold bg-primary text-primary-foreground font-teachers border-l border-[#666666]">
                        <div className="flex items-center justify-center gap-2">
                            {field.name}
                            {field.sort && renderSortIcons(field.column_name)}
                        </div>
                    </th>
                ))}
            </tr>
        </thead>
    );

    const renderTableBody = () => (
        <tbody className='text-center'>
            {schools?.data?.length ? schools.data.map((school: any, idx: number) => (
                <tr key={idx} className="bg-white border-t border-light-shade">
                    <td className="px-6 py-5 text-sm font-normal w-md font-teachers">{school.school_name}</td>
                    <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8] font-teachers">
                        {`${school?.principal_first_name ?? ''} ${school?.principal_last_name ?? ''}`}
                    </td>
                    <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8] font-teachers">{school?.students_count ?? 0}</td>
                    <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">{school?.teachers_count ?? 0}</td>
                    <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8]">{formatDate(school?.contract_start_date)}</td>
                    <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8]">{school?.is_active ? 'Active' : 'Inactive'}</td>
                </tr>
            )) : (
                <tr className="border-light-shade border-t bg-white">
                    <td className="px-6 py-4 text-center" colSpan={6}>No record found</td>
                </tr>
            )}
        </tbody>
    );
    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 rounded-xl">
                {/* Top Stats */}
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {[{
                        label: 'Total Schools',
                        value: dashboard?.totalSchools,
                        icon: Images.school
                    }, {
                        label: 'Total Teachers',
                        value: dashboard?.totalTeachers,
                        icon: Images.principal
                    }, {
                        label: 'Total Students',
                        value: dashboard?.totalStudents,
                        icon: Images.student
                    }, {
                        label: 'Total Questions',
                        value: dashboard?.totalQuestions,
                        icon: Images.questions
                    }, {
                        label: 'Total Missions',
                        value: dashboard?.totalMissions,
                        icon: Images.mission
                    }, {
                        label: 'Total Groups',
                        value: dashboard?.totalGroups,
                        icon: Images.groups
                    }].map((stat, i) => (
                        <div key={i} className="bg-white flex items-center gap-3 border-4 border-box rounded-3xl p-6">
                            <img src={stat.icon} className="w-12 h-12 object-contain" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-semibold leading-8 block">{stat.value}</span>
                                <span className="text-[16px] font-teachers text-gray font-medium block">{stat.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="w-full xl:flex-row lg:flex-row flex flex-col gap-4">
                    <div className="w-full xl:w-[66%] lg:w-1/2 bg-white border-4 border-box rounded-3xl p-4">
                        <ApexBarchart chartData={dashboard?.barChartData} />
                    </div>
                    <div className="w-full xl:w-[32%] lg:w-1/2 bg-white border-4 border-box rounded-3xl p-4">
                        <ApexPiechart />
                    </div>
                </div>

                <div className="border-box mt-2 rounded-3xl border-4 bg-white z-9">
                    <div className="relative bg-white rounded-3xl">
                        <div className="p-4">
                            <div className="mb-6 flex items-center justify-between rounded-3xl bg-[#1481DC17] p-4">
                                <h2 className="text-[1.375rem] font-semibold text-theme">Recently Added Schools</h2>
                                <div className="relative flex h-13 w-2xs items-center justify-end rounded-full bg-white px-5">
                                    <Input
                                        ref={inputRef}
                                        value={searchInput}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setSearchInput(val);
                                            if (val.trim() === '') {
                                                setLastSearched('');
                                                handleSearch();
                                            }
                                        }}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                        onBlur={handleSearch}
                                        placeholder="Search by school..."
                                        className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none focus:shadow-none focus:ring-0 focus-visible:shadow-none focus-visible:ring-0"
                                    />
                                    {searchInput ? (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSearchInput('');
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
                            </div>
                        </div>
                        <div className="overflow-auto">
                            <table ref={tableRef} className="w-full text-left text-sm text-gray-700 rtl:text-right mb-[15px]">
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
