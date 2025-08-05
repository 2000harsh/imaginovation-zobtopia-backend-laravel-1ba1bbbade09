import Images from "@/themes";
import { X } from "lucide-react";
import { Input } from "../ui/input";
import { useRef, useState, useEffect } from "react";
import { router, useForm, usePage, Link } from "@inertiajs/react";
import { Checkbox } from '@/components/ui/checkbox';
import axios from "axios";
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import clsx from "clsx";

export default function SelectStudent({
    onSelectionChange, options, reset, from,
}: {
    onSelectionChange: (ids: number[], students: any[]) => void;
    options: any;
    reset?: boolean;
    from: string;
}) {
    const page = usePage();
    const prefix = page.url.split("/")[1] || "admin";

    type Student = {
        id: number;
        student_first_name: string;
        student_last_name: string;
        student_id?: string | number;
        profile_image?: string;
        classroom?: {
            grade?: {
                grade_name?: string;
            };
            class_name?: string;
        };
        [key: string]: any;
    };

    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
    const [selectedStudents, setSelectedStudents] = useState<any[]>([]);
    const [selectAll, setSelectAll] = useState(false);

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedStudentIds([]);
            setSelectedStudents([]);
            onSelectionChange([], []);
        } else {
            const allIds = students.map((s: any) => s.id);
            setSelectedStudentIds(allIds);
            setSelectedStudents(students);
            onSelectionChange(allIds, students);
        }
        setSelectAll(!selectAll);
    };

    const tableFields = [
        { name: (<Checkbox checked={selectAll} onCheckedChange={handleSelectAll} />), sort: false, column_name: '' },
        { name: 'Student Name', sort: true, column_name: 'student_first_name' },
        { name: 'Student ID', sort: true, column_name: 'student_id' },
        { name: 'Grade', sort: true, column_name: 'grade_id' },
        { name: 'Actions' },
    ];

    const [sort, setSort] = useState({
        order_column: 'student_first_name',
        order_by: 'asc',
    });

    const { data, setData } = useForm({
        order_column: options.order_column,
        order_by: options.order_by,
        search_keyword: options?.search_keyword ?? "",
        filter: options.filter,
    });

    const [value, setValue] = useState(data.search_keyword ?? '');
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
                                                                                                                                                                                                       
    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await axios.get(route('teacher.get-students'), {
                params: {
                    search_keyword: value,
                    order_column: sort.order_column,
                    order_by: sort.order_by,
                },
            });
            setStudents(response.data.students.data || []);
        } catch (err) {
            console.error("Failed to fetch students", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [sort, value]);

    useEffect(() => {
        if (reset) {
            setSelectedStudentIds([]);
            setSelectedStudents([]);
            setSelectAll(false);
        }
    }, [reset]);
    
    const searchRecord = (params: any) => {
        router.get(route(prefix + '.' + from, {
            ...params,
            order_column: sort.order_column,
            order_by: sort.order_by,
        }), {
            replace: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleCheckboxChange = (id: number) => {
        let updatedIds = [...selectedStudentIds];
        let updatedStudents = [...selectedStudents];

        if (updatedIds.includes(id)) {
            updatedIds = updatedIds.filter(tid => tid !== id);
            updatedStudents = updatedStudents.filter(t => t.id !== id);
        } else {
            const newStudent = students.find(t => t.id === id);
            if (newStudent) {
                updatedIds.push(id);
                updatedStudents.push(newStudent);
            }
        }

        setSelectedStudentIds(updatedIds);
        setSelectedStudents(updatedStudents);
        onSelectionChange(updatedIds, updatedStudents);
    };

    const removeSelectedStudent = (id: number) => {
        const updatedIds = selectedStudentIds.filter(tid => tid !== id);
        const updatedStudents = selectedStudents.filter(t => t.id !== id);

        setSelectedStudentIds(updatedIds);
        setSelectedStudents(updatedStudents);
        onSelectionChange(updatedIds, updatedStudents);
    };

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        setSort(prev => ({
            order_column: column,
            order_by: prev.order_column === column && prev.order_by === 'asc' ? 'desc' : 'asc'
        }));
    };

    const renderSortIcons = (column: string) => (
        <div className="inline-flex relative w-5 h-5">
            <a href="#" className={`absolute left-0 top-0 opacity-50 ${column === sort.order_column && sort.order_by === "asc" ? "active opacity-100" : ""}`} onClick={(e) => toggleColumnOrder(e, column)}>
                <img src={Images.UpArrow} alt="Up Sort" className="w-5 h-5" />
            </a>
            <a href="#" className={`absolute left-0 top-0 opacity-50 ${column === sort.order_column && sort.order_by === "desc" ? "active opacity-100" : ""}`} onClick={(e) => toggleColumnOrder(e, column)}>
                <img src={Images.DownArrow} alt="Down Sort" className="w-5 h-5" />
            </a>
        </div>
    );

    const renderTableHeaderField = (field: any, index: number) => (
  <th
    key={index}
    className={clsx(
      "px-6 py-4 text-sm font-bold bg-primary text-primary-foreground font-teachers border-l border-[#666666]",
      {
        "border-transparent rounded-tl-[16px]": index === 0,
        "rounded-tr-[16px]": index ===  4,
      }
    )}
  >
    <div className="flex items-center justify-center gap-1">
      {field.name}
      {field.sort && renderSortIcons(field?.column_name)}
    </div>
  </th>
);


    const renderPageHeader = () => {
        return (
            <div className="relative flex items-center justify-end border-1 border-black h-13 rounded-full px-5 w-2xs">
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

    const renderTableBody = () => (
        <tbody>
            {loading ? (
                <tr className="border-t bg-white">
                    <td colSpan={3} className="px-6 py-4 text-center">Loading...</td>
                </tr>
            ) : students.length ? (
                students.map((student: any, index: number) => (
                    <tr key={index} className="border-t bg-white">
                        <td className="px-6 py-4" align='center'>
                            <Checkbox
                                checked={selectedStudentIds.includes(student.id)}
                                onCheckedChange={() => handleCheckboxChange(student.id)}
                                className="border-black"
                            />
                        </td>
                        <td className="px-2 py-4">
  <div className="flex items-center gap-4 pl-30">
        <img
        src={student.profile_image || Images.studentAvatar}
        alt={student.student_first_name}
        className="w-10 h-10 rounded-full object-cover"
        />
        <span className="flex justify-start text-gray-900 font-medium">
        {student.student_last_name}, {student.student_first_name}
        </span>
  </div>
</td>
                       <td className="px-6 py-4" align='center'>
                            {student?.student_id}
                        </td>
                        <td className="px-6 py-4" align='center'>
                            {(student?.grade?.grade_name ?? '')}
                        </td>
                        <td className="px-6 py-4" align='center'>
                            <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                                <Link href={route('teacher.student.show', { id: student.id })} data={{ from: from }}>View</Link>
                            </Button>
                        </td>
                    </tr>
                ))
            ) : (
                <tr className="border-t bg-white">
                    <td colSpan={5} className="px-6 py-4 text-center">No record found</td>
                </tr>
            )}
        </tbody>
    );

    return (
        <div className="border-box mt-6 bg-white">
            <div className="relative bg-white">
                <div className="mb-6 flex md:flex-row flex-col items-center justify-between rounded-3xl bg-[#1481DC17] p-6">
                    <h2 className="text-[20px] font-semibold text-[#1481DC] flex md:mb-0 mb-2">Select Students</h2>
                    {renderPageHeader()}
                </div>

                {selectedStudents.length > 0 && (
                    <div className="flex flex-wrap gap-4 px-6 mb-4">
                        {selectedStudents.map((student) => (
                            <div key={student.id} className="relative flex flex-col items-center">
                                <img
                                    src={student.profile_image || Images.studentAvatar}
                                    alt={student.student_first_name}
                                    className="h-14 w-14 rounded-full border border-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeSelectedStudent(student.id)}
                                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-black shadow"
                                >
                                    <X size={12} />
                                </button>
                                <span className="mt-1 text-xs text-center">{student.student_first_name} {student.student_last_name}</span>
                            </div>
                        ))}
                    </div>
                )}

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm text-gray-700 rtl:text-right">
                        <thead>
                            <tr>{tableFields.map(renderTableHeaderField)}</tr>
                        </thead>
                        {renderTableBody()}
                    </table>
                </div>
            </div>
        </div>
    );
}
