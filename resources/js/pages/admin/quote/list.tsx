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
        title: 'Quotes',
        href: '/admin/quote',
    },
];

const tableFields = [
    {
        name: "Quote Title",
        sort: true,
        column_name: "title",
    },
    {
        name: "Liked",
        sort: true,
        column_name: "liked",
    },
    {
        name: "Heart",
        sort: true,
        column_name: "hearted",
    },
    {
        name: "Assign To",
        sort: true,
        column_name: "assign_to",
    },
    {
        name: "Status",
        sort: true,
        column_name: "is_active",
    },
    {
        name: "Actions",
    },
];
export default function List({
    quotes,
    roles,
    options,
    success,
    error,
    uid
}: {
    quotes?: any;
    roles?: any;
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
        assign_to: options?.assign_to ?? ""
    });
    const [value, setValue] = useState(data.search_keyword ?? '');
    const [selectedQuote, setSelectedQuote] = useState<any>(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    function formatRoles(roles: string) {
        return roles.split(',').map((role) => role.charAt(0).toUpperCase() + role.slice(1)).join(', ');
    }

    const roleOptions = roles.map((role: any) => ({
        value: role,
        label: `${formatRoles(role)}`,
    }));


    const toggleSchoolStatus = (id: number, newStatus: boolean) => {
        router.post(route('admin.quote.change-status', { id: id }), {
            is_active: newStatus,
        }
        )
    }

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("admin.quote.index", params), {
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

    const renderActions = (quote: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.quote.show', { id: quote.id })} >View</Link>
                </Button>
                <Button variant="secondary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('admin.quote.edit', { id: quote.id })}>Edit</Link>
                </Button>
                <button
                    className="w-9 h-9 bg-[#F0F0F5] border border-[#E3E5E8] inline-flex justify-center items-center rounded-full"
                    onClick={() => {
                        setSelectedQuote(quote);
                        setShowConfirm(true);
                    }}
                >
                    <img src={Images.Trash} alt="Trash" className="w-5 h-5" />
                </button>
            </div>
        )
    };

    const renderAddOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" asChild>
                    <Link href={route('admin.quote.create')} >Add Quote</Link>
                </Button>
                <Button asChild>
                    <Link href={route('admin.quote.create-multiple')}>Add Multiple Quotes</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (quote: any, index: number) => {
        return (
            <tr className="bg-white border-t border-light-shade" key={index}>
                <td className="px-6 py-5 text-sm font-normal w-md font-teachers">
                    {quote?.title}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8]  font-teachers">
                    {quote?.thumbs_up_count ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-xs border-l border-[#E3E5E8]  font-teachers">
                    {quote?.like_count ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {formatRoles(quote?.assign_to ?? '')}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] ">
                    <ToggleSwitch
                        enabled={quote?.is_active}
                        onChange={(value) => toggleSchoolStatus(quote?.id, value)}
                    />
                </td>
                <td className="px-6 py-5 border-l">{renderActions(quote)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {quotes?.data?.length !== 0 ? (
                    quotes?.data?.map((quote: any, index: number) => renderOneField(quote, index))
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
                    placeholder="Search by quote..."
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
                icon={Images.blackTrash}
                isOpen={showConfirm}
                onClose={() => {
                    setShowConfirm(false);
                    setSelectedQuote(null);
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
                                setSelectedQuote(null);
                            }}
                        >Cancel</Button>



                        <Button className="px-16">
                            <Link
                                href={showConfirm ? route('admin.quote.destroy', { quote: selectedQuote?.id ?? null }) : ''}
                                onClick={() => {
                                    setShowConfirm(false);
                                    setSelectedQuote(null);
                                }}
                                method="delete"
                                as="button"
                            >
                                Remove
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
            <Head title="Quotes" />
            <div className="relative bg-white border-4 border-box rounded-3xl flex-row sm:flex flex-col justify-between items-center overflow-hidden p-6 mb-6">
                <h2 className="text-2xl lg:text-left text-center font-semibold text-gray-800">Quotes</h2>
                {renderAddOptions()}
            </div>
            <div>
                {renderDeleteModal()}
                <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                    <div className="flex gap-4 justify-between items-center p-6">
                        {renderPageHeader()}
                        <div className="flex gap-4">
                            <div className="lg:w-[200px] w-[150px]">
                                <Select2
                                    placeholder="Role"
                                    value={
                                        roleOptions.find((opt: any) => String(opt.value) === String(data.assign_to)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        setData("assign_to", value);
                                        searchRecord({
                                            ...data,
                                            assign_to: value,
                                        });
                                    }}
                                    options={roleOptions}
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
                {<Pagination links={quotes?.links} />}
            </div>
        </AppLayout>
    );
}
