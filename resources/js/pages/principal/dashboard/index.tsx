import ApexStackedchart from '@/components/ui/ApexStackedchart';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm} from '@inertiajs/react';
import { useRef, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: '', href: '/dashboard' },
];

const tableFields = [
    {
        name: 'Grade',
        sort: true,
        column_name: 'id',
    },
    {
        name: 'Students',
        sort: true,
        column_name: 'student_first_name',
    },
    {
        name: 'Engagement',
        sort: true,
        column_name: 'grade_id',
    },
    {
        name: 'Avg Score',
        sort: true,
        column_name: 'school_id',
    },
    {
        name: 'Weekly Nimutes',
        sort: true,
        column_name: 'is_active',
    },
    {
        name: 'Teacher Usage',
        sort: true,
        column_name: 'is_active',
    },
    {
        name: 'Standard Mastery',
        sort: true,
        column_name: 'is_active',
    },
    {
        name: 'Actions',
    },
];

export default function Dashboard({
    growthRate,
    missionSuccess,
    weeklyUsage,
    gradePerformance,
    students,
    grades,
    options,
    error,
    uid,
}: {
    growthRate?: any;
    missionSuccess?: any;
    weeklyUsage?: any;
    gradePerformance?: any;
    students?: any;
    grades?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {

    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: options?.search_keyword ?? '',
        filter: options?.filter ?? '',
        school_id: options?.school_id ?? '',
        grade_id: options?.grade_id ?? '',
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const [activeTab, setActiveTab] = useState('tab1');

    const [allGrades] = useState<any[]>(grades?.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    })));
    var [gradeOptions, setGradeOptions] = useState<any[]>(allGrades || []);

    const renderButtons = () => {
        return (
            <div className="flex gap-4 md:mt-0 mt-4 lg:justify-left justify-center">
                <Button variant="secondary">
                    {/* <Link href={route('admin.class.edit', {  })}></Link> */}
                    Print
                </Button>

                <Button>
                    {/* <Link href={route('admin.class.edit', {  })}></Link> */}
                    Download
                </Button>
            </div>
        );
    };

    const searchRecord = (params: any) => {
        router.get(route('principal.manage-student.index', params), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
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

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === 'asc' ? 'desc' : 'asc';

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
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

    const renderTableHeader = () => {
        return (
            <thead className="text-center">
                <tr>{tableFields.map((field, index) => renderTableHeaderField(field, index))}</tr>
            </thead>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} error={error} uid={uid}>
            <Head title="Dashboard" />

            <div className='w-full grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4'>
                <div className='bg-white border-4 rounded-3xl p-4'>
                    <span className='text-[0.875rem] font-bold font-teachers'>Monthly Growth Rate</span>
                    <div className='flex gap-2 mt-4'>
                        <img src={Images.Network} />
                        <div className='flex flex-col'>
                            <span className='text-[1.5rem] font-semibold'>{growthRate}</span>
                            <span className='text-[#666666] font-teachers font-medium text-[0.875rem] truncate w-[100%]'>Average student growth</span>
                        </div>
                    </div>
                </div>
                <div className='bg-white border-4 rounded-3xl p-4'>
                    <span className='text-[0.875rem] font-bold font-teachers'>Mission Success</span>
                    <div className='flex gap-2 mt-4'>
                        <img src={Images.Rocket} />
                        <div className='flex flex-col'>
                            <span className='text-[1.5rem] font-semibold'>{missionSuccess}</span>
                            <span className='text-[#666666] font-teachers font-medium text-[0.875rem] truncate w-[100%]'>Students achieving mastery</span>
                        </div>
                    </div>
                </div>
                <div className='bg-white border-4 rounded-3xl p-4'>
                    <span className='text-[0.875rem] font-bold font-teachers'>Mission Completion</span>
                    <div className='flex gap-2 mt-4'>
                        <img src={Images.Network} />
                        <div className='flex flex-col'>
                            <span className='text-[1.5rem] font-semibold'>90%</span>
                            <span className='text-[#666666] font-teachers font-medium text-[0.875rem] truncate w-[100%]'>Missions completed weekly</span>
                        </div>
                    </div>
                </div>
                <div className='bg-white border-4 rounded-3xl p-4'>
                    <span className='text-[0.875rem] font-bold font-teachers'>Weekly Platform Usage</span>
                    <div className='flex gap-2 mt-4'>
                        <img src={Images.Network} />
                        <div className='flex flex-col'>
                            <span className='text-[1.5rem] font-semibold'>{weeklyUsage}</span>
                            <span className='text-[#666666] font-teachers font-medium text-[0.875rem] truncate w-[100%]'>Avg. time per student</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white border-4 rounded-3xl my-6 p-4'>
                <ApexStackedchart gradePerformance={gradePerformance} />
            </div>

            <div className=''>
                <div className="my-6 rounded-3xl border-4 bg-white p-4">
                <div className="flex-row sm:flex flex-col w-full items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[1.375rem] font-medium">Class Performance</span>
                        <span className='font-teachers font-regular text-[1rem]'>Last Updated: Today at 8:00 AM</span>
                    </div>
                    <div>{renderButtons()}</div>
                </div>
                <div className="my-6 flex w-full items-center justify-between">
                    <div>

                        </div>
                    <div className="flex gap-4">
                        <div className="w-[150px]">
                            <Select2
                                placeholder="Grade"
                                value={
                                    gradeOptions.find((opt: any) => String(opt.value) === String(data.grade_id)) || null
                                }
                                onChange={(selected) => {
                                    const value = selected?.value ?? '';
                                    setData('school_id', value);
                                    setData('grade_id', '');
                                    searchRecord({
                                        ...data,
                                        school_id: value,
                                    });
                                }}
                                options={gradeOptions}
                                isClearable
                            />
                        </div>
                        <Select2
                            placeholder="This Month"
                            // value={
                            //     schoolOptions.find((opt: any) => String(opt.value) === String(data.school_id)) || null
                            // }
                            onChange={(selected) => {
                                const value = selected?.value ?? '';
                                setData('school_id', value);
                                setData('grade_name', '');
                                searchRecord({
                                    ...data,
                                    school_id: value,
                                });
                                // fetchGradesBySchool(value);
                            }}
                            // options={schoolOptions}
                            isClearable
                        />
                    </div>
                </div>
                <div className="overflow-auto">
                    <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
                        {renderTableHeader()}
                        {/* {renderTableBody()} */}
                    </table>
                </div>
            </div>
            </div>
        </AppLayout>
    );
}
