import Images from '@/themes';
import React from 'react';
import { router, useForm, usePage, Link } from '@inertiajs/react';
import clsx from 'clsx';
import { useRef, useState } from 'react';
import { Button } from '../ui/button';
import axios from 'axios';

const tableFields = [
    {
        name: 'Stage',
        sort: true,
        column_name: 'stage_name',
    },
    {
        name: 'Average Score',
        sort: true,
        column_name: 'average_score',
    },
    {
        name: 'Last Activity',
        sort: true,
        column_name: 'last_updated_history',
    },
    {
        name: 'Status',
        sort: true,
        column_name: 'status',
    },
    {
        name: 'Actions',
    },
];

const innertableField = [
    {
        name: 'Mission Name',
        sort: true,
        column_name: 'class_name',
    },
    {
        name: 'Score',
        sort: true,
        column_name: 'class_name',
    },
    {
        name: 'Attempt Date',
        sort: true,
        column_name: 'class_name',
    },
    {
        name: 'Attempt Status',
        sort: true,
        column_name: 'class_name',
    },
    {
        name: 'Action',
        sort: true,
        column_name: 'class_name',
    },
];


const MissionPerformance = ({
    stages = [],
    options = {},
    success,
    error,
    uid,
}: {
    stages?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) => {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? '',
        order_by: options?.order_by ?? '',
        search_keyword: options?.search_keyword ?? '',
    });

    const { props } = usePage();
    const inputRef = useRef<HTMLInputElement>(null);

    const [openedStageId, setOpenedStageId] = useState<number | null>(null);
    const [innerData, setInnerData] = useState<{ [key: number]: any[] }>({});
    const [loadingStageId, setLoadingStageId] = useState<number | null>(null);

    const pathSegments = window.location.pathname.split('/');
    const studentId = pathSegments[pathSegments.length - 1];

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(date);
    };

    const fetchInnerData = async (stageId: number) => {
        setLoadingStageId(stageId);
        try {
            const response = await axios.get(route('teacher.class-progress.fetch-stage-missions'), {
                params: {
                    stage_id: stageId,
                    student_id: studentId,
                },
            });
            setInnerData(prev => ({
                ...prev,
                [stageId]: response?.data?.missions ?? [],
            }));
        } catch (error) {
            console.error('Failed to fetch stage missions', error);
        } finally {
            setLoadingStageId(null);
        }
    };

    const toggleColumnOrder = (e: React.MouseEvent, column: string) => {
        e.preventDefault();
        const orderBy = data.order_column === column && data.order_by === 'asc' ? 'desc' : 'asc';
        setData({ ...data, order_column: column, order_by: orderBy });
        router.get(route('admin.mission.index', { ...data, order_column: column, order_by: orderBy }), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const renderSortIcons = (columnName: string) => (
        <div className="relative inline-flex h-5 w-5">
            <a
                href="#"
                className={`absolute top-0 left-0 ${columnName === data.order_column && data.order_by === 'asc' ? 'opacity-100' : ''}`}
                onClick={(e) => toggleColumnOrder(e, columnName)}
            >
                <img src={Images.UpArrow} alt="Up Sort" className="h-5 w-5" />
            </a>
            <a
                href="#"
                className={`absolute top-0 left-0 ${columnName === data.order_column && data.order_by === 'desc' ? 'opacity-100' : ''}`}
                onClick={(e) => toggleColumnOrder(e, columnName)}
            >
                <img src={Images.DownArrow} alt="Down Sort" className="h-5 w-5" />
            </a>
        </div>
    );

    const renderTableHeader = () => (
        <thead className="text-center">
            <tr>
                {tableFields.map((field, index) => {
                    const isFirst = index === 0;
                    const isLast = index === tableFields.length - 1;
                    return (
                        <th
                            key={index}
                            className={clsx(
                                'bg-primary text-primary-foreground font-teachers border-[#666666] bg-gray-50 px-6 py-4 text-sm font-bold',
                                !isFirst && 'border-l border-[#666666]',
                                {
                                    'rounded-tl-[16px]': isFirst,
                                    'rounded-tr-[16px]': isLast,
                                }
                            )}
                        >
                            <div className="flex items-center justify-center gap-1">
                                {field.name}
                                {field.sort && renderSortIcons(field.column_name)}
                            </div>
                        </th>
                    );
                })}
            </tr>
        </thead>
    );

    const renderInnerTable = (stageId: number) => {
        const missions = innerData[stageId] ?? [];

        return (
            <tr>
                <td colSpan={5} className="mx-12 bg-[#c8e6ff] py-8">
                    <div className="mx-12 overflow-auto">
                        <table className="w-full min-w-[900px] text-center text-sm text-gray-700 rtl:text-right">
                            <thead className="!bg-[#757D89]">
                                <tr className="rounded-2xl">
                                    {innertableField.map((field, index) => {
                                        const isFirst = index === 0;
                                        const isLast = index === innertableField.length - 1;
                                        return (
                                            <th
                                                key={index}
                                                className={clsx('font-teachers bg-[#757D89] px-6 py-4 text-sm font-bold text-white', {
                                                    'rounded-tl-[8px]': isFirst,
                                                    'rounded-tr-[8px]': isLast,
                                                })}
                                            >
                                                <div className="flex items-center justify-center gap-1">
                                                    {field.name}
                                                    {field.sort && renderSortIcons(field.column_name)}
                                                </div>
                                            </th>
                                        );
                                    })}
                                </tr>
                            </thead>
                            <tbody>
                                {missions?.length > 0 ? (
                                    missions?.map((mission: any, index: number) => (
                                        <tr key={mission.id} className="border-light-shade border-t bg-white text-black">
                                            <td className="font-teachers w-md px-6 py-5 text-sm font-medium">{mission?.mission_name ?? '-'}</td>
                                            <td className="font-teachers w-md px-6 py-5 text-sm">{mission?.percentage ?? '-'}{mission?.percentage > 0 ? '%' : ''}</td>
                                            <td className="font-teachers w-md px-6 py-5 text-sm">
                                                {mission?.attempt_date ? formatDate(mission?.attempt_date) : '-'}
                                            </td>
                                            <td className="font-teachers w-md px-6 py-5 text-sm">
                                                <span
                                                    className={clsx('mx-1 rounded-full px-4 py-2 text-sm', {
                                                        'bg-green-100 text-green-800': mission.status === 'Completed',
                                                        'border border-gray-300 bg-white text-gray-700': mission.status === 'Not Started',
                                                        'bg-orange-100 text-orange-800': mission.status === 'In Progress',
                                                    })}
                                                >
                                                    {mission.status ?? '-'}
                                                </span>
                                            </td>
                                            <td className="font-teachers w-md px-6 py-5 text-sm">
                                                <Button variant="primary" disabled={mission?.status !== 'Completed'} className="h-9 min-w-16 py-2 px-4">
                                                    <Link href={route('teacher.class-progress.review-mission', { student_id: studentId, mission_id: mission?.id })}>Review</Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-4">
                                            No missions found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </td>
            </tr>
        );
    };

    const renderActions = (stageId: number) => {
        const isOpen = openedStageId === stageId;
        return (
            <Button
                onClick={() => {
                    setOpenedStageId(isOpen ? null : stageId);
                    if (!innerData[stageId]) fetchInnerData(stageId);
                }}
                variant="secondary"
                className="h-9 min-w-12 px-4 py-2"
            >
                <img
                    src={Images.ArrowDown}
                    className={clsx("h-5 w-5 transition-transform", {
                        'rotate-180': isOpen,
                    })}
                />
            </Button>
        );
    };

    const renderTableBody = () => (
        <tbody className="text-center">
            {stages.length > 0 ? (
                stages.map((stage: any, index: number) => {
                    const isOpen = openedStageId === stage.stage_id;
                    return (
                        <React.Fragment key={stage.stage_id}>
                            <tr className={clsx("border-light-shade border-t text-black", { 'bg-[#a5d6ff]': isOpen })}>
                                <td className="font-teachers px-6 py-5 border-l text-sm font-medium">{stage.stage_name ?? 'N/A'}</td>
                                <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm">{stage.average_score ?? '-'}  {stage?.average_score > 0 ? '%' : ''}</td>
                                <td className="font-teachers border-l border-[#E3E5E8] px-6 py-5 text-sm">
                                    {stage.last_updated_history ? formatDate(stage.last_updated_history) : '-'}
                                </td>
                                <td className="font-teachers border-l border-[#E3E5E8] px-2 py-5 text-sm">
                                    <span
                                        className={clsx('mx-1 font-teachers font-medium text-[0.875rem] rounded-full px-4 py-2 text-sm', {
                                            'bg-green-100 text-green-800': stage.status === 'Completed',
                                            'border border-gray-300 bg-white text-gray-700': stage.status === 'Not Started',
                                            'bg-orange-100 text-orange-800': stage.status === 'In Progress',
                                        })}
                                    >
                                        {stage.status ?? '-'}
                                    </span>
                                </td>
                                <td className="border-l border-r px-6 py-5">{renderActions(stage.stage_id)}</td>
                            </tr>
                            {isOpen && renderInnerTable(stage.stage_id)}
                        </React.Fragment>
                    );
                })
            ) : (
                <tr className="border-light-shade border-t bg-white">
                    <td className="px-6 py-4" colSpan={7}>
                        No record found
                    </td>
                </tr>
            )}
        </tbody>
    );

    return (
        <div className="rounded-3xl border-4 bg-white p-4">
            <span className="font-semibold text-[1.375rem]">Mission Performance</span>
            <div className="mt-4 overflow-auto">
                <table className="w-full text-left text-sm text-gray-700 rtl:text-right">
                    {renderTableHeader()}
                    {renderTableBody()}
                </table>
            </div>
        </div>
    );
};

export default MissionPerformance;
