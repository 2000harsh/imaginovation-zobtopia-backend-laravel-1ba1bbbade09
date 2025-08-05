import { Link, useForm } from '@inertiajs/react';
import { useRef, useState, useEffect } from 'react'
import { Button } from '../ui/button';
import Images from '@/themes';
import axios from 'axios';
import clsx from 'clsx';

const tableFields = [
    {
        name: "Student Name",
        sort: true,
        column_name: "student_first_name",
    },
    {
        name: "Status",
        sort: true,
        column_name: "mission_status",
    },
    {
        name: "Grade",
        sort: true,
        column_name: "grade_name",
    },
    {
        name: "Time Spent",
        sort: true,
        column_name: "total_minutes",
    },
    {
        name: "Score/Accuracy",
        sort: true,
        column_name: "average_score",
    },
    {
        name: "Actions",
    },
];

const StudentProgress = (
    {
        assignedMission
    }: {
        assignedMission: any;
    }
) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
    const [filters, setFiltes] = useState<any[]>([]);
    const { data, setData } = useForm({
        order_column: filters?.order_column ?? '',
        order_by: filters?.order_by ?? '',
    });


    useEffect(() => {
        axios
            .get(route('teacher.class-progress.group-student', { id: assignedMission.id }), {
                params: data,
            })
            .then((response) => {
                setFilteredStudents(response?.data?.students);
                setFiltes(response?.data?.options);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [data]);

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
    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = filters.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
    };
    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {filteredStudents && filteredStudents?.length !== 0 ? (
                    filteredStudents?.map((student: any, index: number) => renderOneField(student, index))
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

    const renderActions = (student: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" disabled={student?.mission_status !== 'Completed'} className="h-9 min-w-16 py-2 px-4">
                    <Link href={route('teacher.class-progress.review-mission', { student_id: student?.student_id, mission_id: assignedMission?.id })}>Review</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    <div className='flex gap-2 items-center pl-4'>
                        <img src={Images.AvatarAlexJohnson} />
                        {student?.student_first_name ?? ''} {student?.student_last_name ?? ''}
                    </div>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8]  font-teachers">
                    <span
                        className={clsx('mx-1 rounded-full px-4 py-2 text-sm', {
                            'bg-green-100 text-green-800': student?.mission_status === 'Completed',
                            'border border-gray-300 bg-white text-gray-700': student?.mission_status === 'Not Started' || student?.mission_status === 'Pending',
                            'bg-orange-100 text-orange-800': student?.mission_status === 'In Progress',
                        })}
                    >
                        {student?.mission_status === 'Pending' ? 'Not Started' : student?.mission_status}
                    </span>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {student?.grade_name ?? ''}
                </td>
                <td className="px-2 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {student?.total_minutes ?? ''}
                </td>
                <td className="px-2 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {student?.average_score ?? ''}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(student)}</td>
            </tr>
        );
    };

    return (
        <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
            {renderTableHeader()}
            {renderTableBody()}
        </table>
    )
}

export default StudentProgress;
