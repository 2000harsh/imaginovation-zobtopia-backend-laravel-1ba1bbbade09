import { Head, Link, router, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import Pagination from '@/components/ui/pagination';
import { useState, useRef } from 'react';
import Select2 from '@/components/ui/select2';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Intervention',
        href: '/principal/intervention',
    },
];

const tableFields = [
    {
        name: "Group Name",
        sort: true,
        column_name: "id",
    },
    {
        name: "Grade",
        sort: true,
        column_name: "classroom_id",
    },
    {
        name: "Total Students",
        sort: true,
        column_name: "students_count",
    },
    {
        name: "Progress",
        sort: true,
        column_name: "progress",
    },
    {
        name: "Actions",
    },
];
export default function List({
    interventions,
    grades,
    options,
    success,
    error,
    info,
    warning,
    uid
}: {
    interventions?: any;
    grades?: any;
    options?: any;
    success?: any;
    error?: any;
    info?: any;
    warning?: any;
    uid?: any;
}) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
        grade_id: options?.grade_id ?? "",
    });

    const gradeOptions = grades.map((grade: any) => ({
        value: grade.id,
        label: `${grade.grade_name}`,
    }));
    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("principal.intervention.index", params));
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

    const renderActions = (intervention: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('principal.intervention.show', { id: intervention.id })} >View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('principal.intervention.edit', { id: intervention.id })}>Edit</Link>
                </Button>
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2">
                <Button asChild>
                    <Link href={route('principal.intervention.create')} >Create New Group</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (intervention: any, index: number) => {
        console.log(intervention);
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-regular w-md font-teachers">
                    {intervention?.group_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-regular w-md font-teachers">
                    {(intervention?.grade?.grade_name ?? '')}
                </td>
                <td className="px-6 py-5 text-sm font-regular w-sm border-l border-[#E3E5E8]  font-teachers">
                    {intervention?.students_count ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-regular w-xs border-l border-[#E3E5E8]  font-teachers">
                    {intervention?.progress ? intervention?.progress + '%' : ''}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(intervention)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {interventions?.data && interventions?.data?.length !== 0 ? (
                    interventions?.data?.map((intervention: any, index: number) => renderOneField(intervention, index))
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
    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} info={info} warning={warning} uid={uid}>
            <Head title="Intervention" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-2xl font-medium text-[#050506]">Intervention</h2>
                {renderAddOptions()}
            </div>
            <div>
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex justify-end items-center p-6">
                        <div className='flex gap-4'>
                            <div className="w-[180px]">
                                <Select2
                                    placeholder="GRADE"
                                    isClearable
                                    options={gradeOptions}
                                    value={gradeOptions.find(
                                        (option: any) => String(option.value) === String(data.grade_id)
                                    ) || null}
                                    onChange={(selected) => {
                                        const gradeId = selected?.value ?? "";
                                        setData("grade_id", gradeId);
                                        searchRecord({
                                            ...data,
                                            grade_id: gradeId,
                                        });
                                    }}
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
                <Pagination links={interventions?.links} />
            </div>
        </AppLayout>
    );
}
