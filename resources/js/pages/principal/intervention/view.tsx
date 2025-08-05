import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import GroupHeader from '@/components/groups/groupHeader';
import GroupFilters from '@/components/groups/groupFilters';
import GroupStudentTable from '@/components/groups/groupStudentTable';
import MissionPerformanceTabs from '@/components/groups/missionPerformanceTabs';
import { type BreadcrumbItem } from '@/types';
import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

const tableFields = [
    { name: 'Student Name', sort: true, column_name: 'student_first_name' },
    { name: 'Weekly Avg, Minutes', sort: true, column_name: 'total_minutes' },
    { name: 'Mission Completed', sort: true, column_name: 'missions_completed' },
    { name: 'Mission Passed', sort: true, column_name: 'missions_passed' },
    { name: 'Average Score', sort: true, column_name: 'average_score' },
    { name: 'Actions', sort: false, column_name: '' },
];

export default function View({ intervention, options, success, error, uid, performances, otherData }: any) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [filteredStudents, setFilteredStudents] = useState<any[]>([]);

    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        start_date: options?.start_date ?? '',
        search_keyword: options?.search_keyword ?? '',
        end_date: options?.end_date ?? '',
        performance: options?.performance ?? '',
    });

    useEffect(() => {
        axios
            .get(route('principal.intervention.group-student', { id: intervention?.id }), {
                params: data,
            })
            .then((response) => {
                setFilteredStudents(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [data]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: route('principal.intervention.index') },
        { title: 'Group Detail', href: route('principal.intervention.show', { id: intervention?.id }) },
    ];

    const humanizeDate = (datetime: string): string => {
        const date = parseISO(datetime);
        if (isToday(date)) return `Today at ${format(date, 'h:mm a')}`;
        if (isYesterday(date)) return `Yesterday at ${format(date, 'h:mm a')}`;
        return format(date, "MMMM d, yyyy 'at' h:mm a");
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Group Detail" />

            <GroupHeader intervention={intervention} otherData={otherData} />

            <div className="my-6 rounded-3xl border-4 bg-white p-6">
                <div className="flex justify-between mb-6">
                    <div className="flex flex-col">
                        <span className="font-medium text-[1.375rem]">Students</span>
                        <span className='font-teachers font-regular text-[1rem]'>Last Updated: {intervention?.updated_at ? humanizeDate(intervention?.updated_at) : ''}</span>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="secondary">Print</Button>
                        <Button>Download</Button>
                    </div>
                </div>
                <hr />
                <GroupFilters
                    inputRef={inputRef}
                    performances={performances}
                    onFilterChange={(filters: any) => {
                        setData((prev) => ({
                            ...prev,
                            start_date: filters.start_date,
                            end_date: filters.end_date,
                            performance: filters.performance,
                            search_keyword: filters.search_keyword
                        }));
                    }}
                />

                <div className="overflow-auto">
                    <GroupStudentTable
                        students={filteredStudents?.students ?? []}
                        tableFields={tableFields}
                        orderColumn={data.order_column}
                        orderBy={data.order_by}
                        onSortChange={(order_column: string, order_by: string) => {
                            setData((prev) => ({
                                ...prev,
                                order_column,
                                order_by,
                            }));
                        }}
                    />
                </div>
            </div>

            <MissionPerformanceTabs missions={intervention?.assigned_mission} />
        </AppLayout>
    );
}
