import { Button } from '@/components/ui/button';
import { Link, usePage } from '@inertiajs/react';
import Images from '@/themes';

interface TableField {
    name: string;
    sort: boolean;
    column_name: string;
}

export interface GroupStudentTableProps {
    students: any[];
    tableFields: TableField[];
    onSortChange: (order_column: string, order_by: string) => void;
    orderColumn: string;
    orderBy: string;
}

export default function GroupStudentTable({
    students,
    tableFields,
    onSortChange,
    orderColumn,
    orderBy,
}: GroupStudentTableProps) {

    const { props } = usePage();
    const groupId = props?.intervention?.id ?? props?.id;
    console.log('groupId', groupId)
    const renderActions = (student: any) => (
        <div className="flex items-center gap-2">
            <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                <Link
                    href={route('principal.student.show', {
                        student_id: student?.student_id,
                        group_id: groupId,
                    })}
                >
                    VIEW
                </Link>
            </Button>
        </div>
    );

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const newOrder = orderColumn === column && orderBy === "asc" ? "desc" : "asc";
        onSortChange(column, newOrder);
    };

    const renderSortIcons = (columnName: string) => {
        return (
            <div className="inline-flex relative w-5 h-5">
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === orderColumn && orderBy === "asc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5" />
                </a>
                <a href="#"
                    className={`absolute left-0 top-0 opacity-50 ${columnName === orderColumn && orderBy === "desc" ? "active opacity-100" : ""}`}
                    onClick={(e) => toggleColumnOrder(e, columnName)}
                >
                    <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5" />
                </a>
            </div>
        );
    };


    const renderOneField = (student: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal border-r w-md font-teachers">
                    <div className='flex items-center gap-4 pl-5'>
                        <div className="relative h-[2.8rem] w-[2.8rem] overflow-hidden rounded-full bg-[#FFD196] border border-1 border-b-3 border-r-3 border-[#F17B00]">
                                                            <img
                                                                src={student.profile_image || Images.studentAvatar}
                                                                alt={student.student_first_name}
                                                                className="absolute top-2 left-0 w-full h-auto scale-130 object-cover object-top"
                                                            />
                                                        </div>
                    {(student?.student_first_name ?? '') + ' ' + (student?.student_last_name ?? '')}
                    </div>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {student?.total_minutes ?? '—'}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8] font-teachers">
                    {student?.missions_completed ?? '—'}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8] font-teachers">
                    {student?.missions_passed ?? '—'}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8] font-teachers">
                    {student?.average_score ? student?.average_score + '%' : '—'}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(student)}</td>
            </tr>
        );
    };
    const renderTableHeaderField = (field: TableField, index: number) => (
        <th
            key={index}
            className="bg-primary text-primary-foreground font-teachers border-l border-[#666666] px-6 py-4 text-sm font-bold"
        >
            <div className="flex items-center justify-center gap-1">
                {field.name}
                {field.sort && renderSortIcons(field.column_name)}
            </div>
        </th>
    );

    const renderTableHeader = () => (
        <thead className="text-center">
            <tr>{tableFields?.map(renderTableHeaderField)}</tr>
        </thead>
    );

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
        <div className="overflow-auto">
            <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
                {renderTableHeader()}
                {renderTableBody()}
            </table>
        </div>
    );
}
