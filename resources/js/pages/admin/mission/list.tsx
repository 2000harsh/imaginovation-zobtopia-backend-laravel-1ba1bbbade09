import { Head, Link, router, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import Images from '@/themes';
import Pagination from '@/components/ui/pagination';
import { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Modal from '@/components/modal';
import ToggleSwitch from '@/components/toogle-switch';
import { Button } from '@/components/ui/button';
import Select2 from '@/components/ui/select2';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Missions',
        href: '/admin/mission',
    },
];

const tableFields = [
    {
        name: "World Name",
        sort: true,
        column_name: "world_name",
    },
    {
        name: "Total Stage",
        sort: true,
        column_name: "stages_count",
    },
    {
        name: "Reward Points",
        sort: true,
        column_name: "reward_points",
    },
    {
        name: "Status",
        sort: true,
        column_name: "is_active",
    },
    {
        name: "Archived",
        sort: true,
        column_name: "is_archived",
    },
    {
        name: "Actions",
    },
];
export default function List({
    missions,
    options,
    success,
    error,
    uid
}: {
    missions?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
}) {
    const { data, setData } = useForm({
        order_column: options?.order_column ?? "",
        order_by: options?.order_by ?? "",
        search_keyword: options?.search_keyword ?? "",
        filter: options?.filter ?? "",
        status: options?.status ?? "",
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedMission, setSelectedMission] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const statusOptions = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];

    const toggleMissionStatus = (id: number, newStatus: boolean) => {
        setSelectedMission({ id, newStatus });
        setShowConfirm(true);
    };

    const toggleMissionArchive = (id: number, newStatus: boolean) => {
        setSelectedMission({ id, newStatus });
        setShowConfirmArchive(true);
    };

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("admin.mission.index", params), {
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
                <div className="flex items-center justify-between gap-1">
                    {field.name}
                    {field.sort && renderSortIcons(field?.column_name)}
                </div>
            </th>
        );
    };

    const renderTableHeader = () => {
        return (
            <thead>
                <tr>
                    {tableFields.map((field, index) =>
                        renderTableHeaderField(field, index),
                    )}
                </tr>
            </thead>
        );
    };

    const renderActions = (mission: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.mission.show', { id: mission?.id })} >View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.mission.edit', { id: mission?.id })}>Edit</Link>
                </Button>
                {/* <button
                    className="w-9 h-9 bg-[#F0F0F5] border border-[#E3E5E8] inline-flex justify-center items-center rounded-full"
                    onClick={() => {
                        setSelectedMission(mission);
                        setShowConfirm(true);
                    }}
                >
                    <img src={Images.Trash} alt="Trash" className="w-5 h-5" />
                </button> */}
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" asChild>
                    <Link href={route('admin.mission.create')} >Add World</Link>
                </Button>
                <Button asChild>
                    <Link href={route('admin.mission.create-multiple')}>Add Multiple Worlds</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (mission: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {mission?.world_name}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8]  font-teachers">
                    {mission?.stages_count ?? 0}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {mission?.reward_points ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={mission?.is_active}
                        onChange={(value) => toggleMissionStatus(mission?.id, value)}
                    />
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={mission?.is_archived}
                        onChange={(value) => toggleMissionArchive(mission.id, value)}
                    />
                </td>
                <td className="px-6 py-5 border-l">{renderActions(mission)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody>
                {missions?.data.length !== 0 ? (
                    missions?.data.map((mission: any, index: number) => renderOneField(mission, index))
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
                    onBlur={handleSearch}
                    placeholder="Search by world name..."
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

    const renderDeleteModal = () => {
        return (
            <Modal
                isOpen={showConfirm}
                onClose={() => {
                    setShowConfirm(false);
                    setSelectedMission(null);
                }}
                title="Are you sure you want to delete this ?"
                type="warning"
                actions={
                    <>
                        <Button
                            variant="secondary"
                            className="px-16"
                            onClick={() => {
                                setShowConfirm(false);
                                setSelectedMission(null);
                            }}
                        >
                            Cancel
                        </Button>
                        <Button className="px-16">
                            <Link
                                href={showConfirm ? route('admin.mission.destroy', { mission: selectedMission?.id ?? null }) : ''}
                                onClick={() => {
                                    setShowConfirm(false);
                                    setSelectedMission(null);
                                }}
                                method="delete"
                                as="button"
                            >
                                Delete
                            </Link>
                        </Button>
                    </>
                }
            />
        )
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

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Missions" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex-row sm:flex flex-col justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Missions</h2>
                {renderAddOptions()}
            </div>
            <div>
                {renderDeleteModal()}
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex justify-between gap-4 items-center p-6">
                        {renderPageHeader()}
                        <div className='flex gap-4'>
                            <div className="lg:w-[180px] w-[155px]">
                                <Select2
                                    placeholder="Status"
                                    value={
                                        statusOptions.find((opt: any) => opt.value === data.status) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("status", value);
                                        searchRecord({
                                            ...data,
                                            status: value,
                                        });
                                    }}
                                    options={statusOptions}
                                    isClearable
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
                <Pagination links={missions?.links} />
            </div>

            {/* Confirmation Modal for Status Change */}
            {showConfirm && selectedMission && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    title={`Are you sure you want to ${selectedMission.newStatus ? 'active' : 'inactive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirm(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.mission.change-status', { id: selectedMission.id }), {
                                        is_active: selectedMission.newStatus,
                                    });
                                    setShowConfirm(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}

            {/* Confirmation Modal for Archive Change */}
            {showConfirmArchive && selectedMission && (
                <Modal
                    icon={Images.blackTrash}
                    isOpen={showConfirmArchive}
                    onClose={() => setShowConfirmArchive(false)}
                    title={`Are you sure you want to ${selectedMission.newStatus ? 'archive' : 'unarchive'} this?`}
                    type="warning"
                    actions={
                        <>
                            <Button
                                variant="secondary"
                                className="px-16"
                                onClick={() => setShowConfirmArchive(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="px-16"
                                onClick={() => {
                                    router.post(route('admin.mission.change-archive', { id: selectedMission.id }), {
                                        is_archived: selectedMission.newStatus,
                                    });
                                    setShowConfirmArchive(false);
                                }}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                />
            )}
        </AppLayout>
    );
}
