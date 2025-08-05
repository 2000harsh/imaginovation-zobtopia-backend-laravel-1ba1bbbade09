import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import Images from '@/themes';

interface StudentTableProps {
    students: any[];
    selectedIds?: number[];
    onToggle?: (id: number) => void;
    onToggleAll?: () => void;
    showCheckbox?: boolean;
}

export default function StudentTable({
    students = [],
    selectedIds = [],
    onToggle,
    onToggleAll,
    showCheckbox = true,
}: StudentTableProps) {
    const tableFields = [
        ...(showCheckbox ? [{ name: '', sort: false, column_name: 'checkbox' }] : []),
        { name: 'Student Name', sort: true, column_name: 'student_first_name' },
        { name: 'Student Id', sort: true, column_name: '' },
        { name: 'Grade', sort: true, column_name: '' },
        { name: 'Accuracy', sort: true, column_name: '' },
        { name: 'Status', sort: true, column_name: '' },
        { name: 'Actions' },
    ];

    return (
        <table className="w-full text-sm text-gray-700">
            <thead className="text-center">
                <tr>
                    {tableFields.map((field, index) => (
                        <th
                            key={index}
                            className="bg-primary text-primary-foreground font-teachers border-l border-[#666666] px-6 py-4 text-sm font-bold"
                        >
                            <div className="flex items-center justify-center gap-1">
                                {showCheckbox && index === 0 ? (
                                    <Checkbox
                                        checked={students.length > 0 && selectedIds.length === students.length}
                                        onCheckedChange={onToggleAll}
                                    />
                                ) : (
                                    field.name
                                )}
                            </div>
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="text-center">
                {students?.length > 0 ? (
                    students.map((student, index) => (
                        <tr className="bg-white border-t border-light-shade" key={index}>
                            {showCheckbox && (
                                <td className="px-6 py-5">
                                    <Checkbox
                                        checked={selectedIds.includes(student.id)}
                                        onCheckedChange={() => onToggle?.(student.id)}
                                    />
                                </td>
                            )}
                            <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                                <Avatar className="size-8 overflow-hidden rounded-full">
                                    <AvatarImage
                                        src={student.profile_image || Images.studentAvatar}
                                        alt={student.teacher_first_name}
                                    />
                                </Avatar>
                                {(student?.student_first_name ?? '') + ' ' + (student?.student_last_name ?? '')}
                            </td>
                            <td className="px-6 py-5 text-sm font-normal border-l border-[#E3E5E8] font-teachers">
                                {student?.student_id ?? '-'}
                            </td>
                            <td className="px-6 py-5 text-sm font-normal border-l border-[#E3E5E8] font-teachers">
                                {student?.classroom?.grade?.grade_name ?? '-'}
                            </td>
                            <td className="px-6 py-5 text-sm font-normal border-l border-[#E3E5E8] font-teachers">
                                49%
                            </td>
                            <td className="px-6 py-5 text-sm font-normal border-l border-[#E3E5E8] font-teachers">
                                Need Support
                            </td>
                            <td className="px-6 py-5 border-l">
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="primary"
                                        className="h-9 min-w-16 py-2 px-4"
                                        asChild
                                    >
                                        <Link
                                            href={route('principal.manage-student.show', {
                                                id: student.id,
                                            })}
                                        >
                                            VIEW
                                        </Link>
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr className="bg-white border-t boder-light-shade">
                        <td className="px-6 py-4" colSpan={showCheckbox ? 7 : 6} align="center">
                            No record found
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}
