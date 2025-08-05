import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import Pagination from '@/components/ui/pagination';
import { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Modal from '@/components/modal';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';
import axios from 'axios';

const tableFields = [
    {
        name: "Students Name",
        sort: true,
        column_name: "student_first_name",
    },
    {
        name: "Status",
        sort: true,
        column_name: "status",
    },
    {
        name: "Time Spent",
        sort: true,
        column_name: "total_minutes",
    },
    {
        name: "Score / Accuracy",
        sort: true,
        column_name: "percentage",
    },
    {
        name: "Actions",
    },
];
export default function List({
    students,
    grades,
    mission,
    options,
    success,
    error,
    uid,
}: {
    students?: any;
    grades?: any;
    mission?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    console.log('mission', mission)
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
    });

    const [allGrades] = useState<any[]>(grades?.map((grade: any) => ({
        value: grade.grade_name,
        label: grade.grade_name,
    })));

    const page = usePage();
    const urlSegments = page.url.split('/');
    const missionId = urlSegments[4];

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: route('principal.intervention.index') },
        { title: 'Group Detail', href: route('principal.intervention.show', { id: mission?.group_id }) },
        { title: 'Mission Performance', href: route('principal.intervention.mission-detail', { group_id: mission?.group_id, mission_id: missionId }) },
    ];

    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route('principal.intervention.mission-performance', {
            mission_id: mission?.id,
        }), {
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
                <Button disabled={student?.status !== 'Completed'} variant="primary" className="h-9 min-w-16 py-2 px-4">
                    <Link href={route('principal.intervention.review-mission', {
                        student_id: student?.student_id,
                        mission_id: student?.group_mission_id,
                    })} >Review</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="border-light-shade border-t bg-white" key={index}>
                <td className="font-teachers w-md px-6 py-5 text-sm font-normal">
                    <div className="flex items-center gap-4 lg:pl-10 pl-0">
                        <img
                            src={student.profile_image || Images.studentAvatar}
                            alt={student.student_first_name}
                            className="h-12 w-12 rounded-full object-cover"
                        />
                        <div className="text-left">
                            <span className="font-medium text-gray-900 block">
                                {(student?.student_first_name ?? '') + ' ' + (student?.student_last_name ?? '')}
                            </span>
                        </div>
                    </div>
                </td>
                <td className="font-teachers w-sm border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                    <span
                        key={index}
                        className={`mx-1 rounded-full px-3 py-1 font-normal ${student?.status?.toLowerCase() === 'completed' ? 'bg-[#F1FAF4] text-[#11AB40]' : 'bg-[#FF8F550F] text-[#F17B00]'
                            }`}
                    >
                        {student?.status ?? 'Pending'}
                    </span>
                </td>
                <td className="font-teachers w-xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                    {student?.total_minutes ?? '-'} {student?.total_minutes > 0 ? (student?.total_minutes > 1 ? 'minutes' : 'minute') : ''}
                </td>
                <td className="font-teachers w-xs border-l border-[#E3E5E8] px-6 py-5 text-sm font-normal">
                    {student?.percentage ?? '0'}
                    {student?.percentage > 0 ? '%' : ''}
                </td>
                <td className="border-l px-6 py-5">{renderActions(student)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        const uniqueStudents = students?.reduce((acc: any[], current: any) => {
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
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Mission Performance" />
            <div className="bg-white border-4 rounded-3xl flex md:flex-row flex-col gap-6 items-center p-1 mb-6">
                <div className="flex">
                    <img
                        src={mission?.image}
                        alt={mission?.mission_name}
                        className="rounded-[24px] w-65 h-40"
                    />
                </div>

                <div className="">
                    <p className="text-gray-500 text-sm md:text-base font-medium mb-1">{mission?.stage_name ?? ''}</p>
                    <h2 className="text-black text-xl md:text-2xl font-bold">{mission?.mission_name ?? ''}</h2>
                </div>
            </div>
            <div>
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex md:flex-row flex-col gap-4 justify-between items-center p-6">
                        <h2 className="text-[1.375rem] font-medium text-[#050506] md:mb-0 mb-2">Student Progress</h2>
                    </div>
                    <div className="overflow-auto">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-700">
                            {renderTableHeader()}
                            {renderTableBody()}
                        </table>
                    </div>
                </div>
                <Pagination links={students?.links} />
            </div>
        </AppLayout>
    );
}
