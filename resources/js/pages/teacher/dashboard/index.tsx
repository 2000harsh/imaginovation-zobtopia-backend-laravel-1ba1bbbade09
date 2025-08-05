import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import Select2 from '@/components/ui/select2';
/* import { messaging } from '@/firebase';
import { getToken, onMessage } from 'firebase/messaging'; */

const breadcrumbs: BreadcrumbItem[] = [{ title: '', href: '/dashboard' }];

const Achievements = [
    {
        icon: Images.Achievement1,
        title: '12.5%',
        subtext: 'Weekly Progress',
        Arrow: Images.Profit,
        color: 'text-[#F17B00]',
    },
        {
        icon: Images.Achievement2,
        title: '85%',
        subtext: 'Success Rate',
        Arrow: Images.Profit,
        color: 'text-[#11AB40]',
    },
        {
        icon: Images.Achievement3,
        title: '95%',
        subtext: 'Engagement',
        Arrow: Images.Loss,
        color: 'text-[#9500F0]',
    },
]

const MessageCenter = [
    {
        icon: Images.MessCenter1Filled,
        title: 'Send Message',
        routeName: 'teacher.send-message',
        bg: 'bg-[#FEF3E8]',
        iconBg: 'bg-[#FFB572]',
        text: 'text-[#F17B00]',
        border: 'border-[#FFB572]'
    },
    {
        icon: Images.MessCenter2Filled,
        title: 'Send Praise',
        routeName: 'teacher.send-praise',
        bg: 'bg-[#e2f5e8]',
        iconBg: 'bg-[#11AB4052]',
        text: 'text-[#11AB40]',
        border: 'border-[#11AB4052]'
    },
    {
        icon: Images.MessCenter3Filled,
        title: 'Send Encouragement',
        routeName: 'teacher.send-encouragement',
        bg: 'bg-[#9500F017]',
        iconBg: 'bg-[#DCAAFE]',
        text: 'text-[#9500F0]',
        border: 'border-[#DCAAFE]'
    }
]

const tableFields = [
    {
        name: "Missions",
        sort: true,
        column_name: "mission_name",
    },
    {
        name: "Class Progress",
        sort: true,
        column_name: "grade_name",
    },
    {
        name: "Average Score",
        sort: true,
        column_name: "school_name",
    },
    {
        name: "Actions",
    },
];

export default function Dashboard({ missions,
    quote,
    grades,
    options,
    success,
    error,
    uid}: {
    missions?: any;
    quote?: any;
    grades?: any;
    options?: any;
    success?: any;
    error?: any;
    uid?: any;
    }) {
    const page = usePage();
    const { auth } = page.props as any;
    const currentUser = auth.teacher;

    const [index, setIndex] = useState(0);
    const { data, setData } = useForm({
            order_column: options?.order_column ?? "",
            order_by: options?.order_by ?? "",
            search_keyword: options?.search_keyword ?? "",
            filter: options?.filter ?? "",
            grade_id: currentUser.grade_id ?? "",
        });

    const [allGrades] = useState<any[]>(grades?.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    })));
    var [gradeOptions, setGradeOptions] = useState<any[]>(allGrades || []);

    const statusMap: Record<string, { label: string; color: string }> = {
        completed: { label: 'Completed', color: 'text-green-600' },
        pending: { label: 'Not Started', color: 'text-gray-500' },
        in_progress: { label: 'In Progress', color: 'text-yellow-500' },
    };

    const toggleColumnOrder = (e: any, column: string) => {
        e.preventDefault();
        const orderBy = options.order_by === "asc" ? "desc" : "asc";

        setData({ ...data, order_column: column, order_by: orderBy });
        searchRecord({ ...data, order_column: column, order_by: orderBy });
    };

    const searchRecord = (params: any) => {
        router.get(route("teacher.dashboard", params), {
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

    const renderActions = (mission: any) => {
        return (
            <div className="flex items-center gap-2">
                <Button variant="primary" className="h-9 min-w-16 py-2 px-4" asChild>
                    <Link href={route('teacher.class-progress.show', { id: mission?.id })} >View</Link>
                </Button>
            </div>
        )
    };

    const renderOneField = (mission: any, index: number) => {
        const statusInfo = statusMap[mission?.status] ?? { label: 'Unknown', color: 'text-gray-400' };
        return (
            <tr className="bg-white font-teachers text-sm font-normal border-t border-light-shade" key={index}>
                <td className="px-6 py-5 font-normal w-md font-teachers">
                    {mission?.mission_name ?? ''}
                </td>
                <td className="px-6 py-5 text-sm font-normal w-sm border-l border-[#E3E5E8] font-teachers">
                    <span
                                                            className={clsx('mx-1 rounded-full px-4 py-2 text-sm', {
                                                                'bg-green-100 text-green-800': mission.status === 'completed',
                                                                'border border-gray-300 bg-[#F5F5F5] text-gray-700': mission.status === 'Not Started' || mission.status === 'pending',
                                                                'bg-orange-100 text-orange-800': mission.status === 'in_progress',
                                                            })}
                                                        >
                        {mission.status === 'pending' ? 'Not Started' : mission.status}
                    </span>
                </td>
                <td className="px-6 py-5 text-sm font-normal w-3xs border-l border-[#E3E5E8] font-teachers">
                    {mission?.average_score ?? 0}
                </td>
                <td className="px-6 py-5 border-l">{renderActions(mission)}</td>
            </tr>
        );
    };

    const renderTableBody = () => {
        return (
            <tbody className='text-center'>
                {missions?.length !== 0 ? (
                    <>
                    {missions
                        .slice()
                        .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                        .slice(0, 3)
                        .map((mission: any, index: number) => renderOneField(mission, index))
                    }
                    {missions?.length > 3 && (
                        <tr className="bg-white border-t boder-light-shade">
                            <td colSpan={4} className="px-6 py-4 text-center">
                                <Link
                                    href={route('teacher.class-progress.misison-progress')}
                                    className="text-blue-600 hover:underline font-semibold"
                                >
                                    View More
                                </Link>
                            </td>
                        </tr>
                    )}
                    </>
                ) : (
                    <tr className="bg-white border-t boder-light-shade">
                        <td className="px-6 py-4" colSpan={4} align='center'>
                            No record found
                        </td>
                    </tr>
                )}
            </tbody>
        );
    };

    const [likes, setLikes] = useState<{ thumbsup: boolean; like: boolean }>({
        thumbsup: quote?.like_info?.is_thumbsup ?? false,
        like: quote?.like_info?.is_like ?? false,
    });

    // Optionally, fetch initial like state for the user on mount

    const handleToggle = async (action: 'thumbsup' | 'like') => {
        if (!quote?.id) return;
        try {
            const res = await axios.post(route('teacher.quote.like.toggle', { quote: quote.id }), { action });
            setLikes((prev) => ({
                ...prev,
                [action]: res.data.status === 'added',
            }));

            if (res.data.status === 'added') {
                toast.success(
                    action === 'thumbsup'
                        ? 'Thumbs up added!'
                        : 'Like added!'
                );
            } else {
                toast.info(
                    action === 'thumbsup'
                        ? 'Thumbs up removed!'
                        : 'Like removed!'
                );
            }
        } catch (e) {
            // handle error
            console.log('Error:',e);
        }
    };

    /* // to store fcm token for the logged in user and show notification
    useEffect(() => {
        if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/firebase-messaging-sw.js').then((registration) => {
            getToken(messaging, {
                vapidKey: "BC-S9BRe-gUmh5MU6MoKNd2fjAzhoHsOTQm_4_97XVosqw94QPoy421FUP2IawoseMNZr1UvcynxHLiZJdNBYHM",
                serviceWorkerRegistration: registration,
            }).then((currentToken) => {
                if (currentToken) {
                    console.log('Current FCM token:', currentToken);
                    axios.post('/teacher/fcm-token', {
                    token: currentToken,
                    user_type: 'teacher',
                    });
                }else {
                    console.warn('No FCM token retrieved');
                }
            }).catch(err => {
                console.error('FCM token error:', err);
            });

            // Listen for messages while app is open
            onMessage(messaging, (payload) => {
                console.log('Foreground notification:', payload);

                const notification = payload.notification;

                if (notification && notification.title && notification.body) {
                    new Notification(notification.title, {
                    body: notification.body,
                    icon: '/logo.png',
                    });
                }else{
                    console.warn('No notification');
                }
            });
        });
        }
    }, []); */

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Dashboard" />

            <div className="flex-row xl:flex flex-col w-full gap-4">
                <div className="flex flex-1 w-full flex-col gap-4">
                    {quote && (
                    <div className="">
                        <div className="w-full overflow-hidden border-4 rounded-[24px] bg-white shadow-lg">
                            <div className="flex">
                                <div className="w-full flex-shrink-0 p-4">
                                    <span className='font-kalam text-[26px] font-normal'>" {quote?.description} "</span>
                                    <div className='flex justify-end gap-4'>
                                        <div className='cursor-pointer' onClick={() => handleToggle('thumbsup')}>
                                            {likes.thumbsup ? <img src={Images.TeacherThumbsupFilled} className='w-[28px] h-[28px]' /> : <img src={Images.TeacherThumbsup} className='w-[28px] h-[28px]' /> }
                                        </div>
                                         <div className='cursor-pointer' onClick={() => handleToggle('like')}>
                                            {likes.like ? <img src={Images.TeacherLikeFilled} className='w-[28px] h-[28px]' /> : <img src={Images.TeacherLike} className='w-[28px] h-[28px]' /> }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                    <div className="bg-white border-4 rounded-[24px] p-4">
                        <div className='flex justify-between items-center'>
                            <span className='text-[1.37rem] text-[#050506] font-medium'>Class Achievements</span>
                            <Select2
                                placeholder="GRADE"
                                value={
                                    gradeOptions.find((opt: any) => String(opt.value) === String(data.grade_id)) || null
                                }
                                onChange={(selected) => {
                                    const value = selected?.value ?? "";
                                    if (String(data.grade_id) === String(value)) return;
                                    const newData = { ...data, grade_id: value };
                                    setData(newData);
                                    searchRecord(newData);
                                }}
                                options={gradeOptions}
                                isClearable
                            />
                        </div>
                        <div className='grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-4'>
                            {Achievements.map((items, idx) => (
                                <div key={idx} className='w-full flex justify-center items-center p-4 gap-3 border-1 border-[#E3E5E8] rounded-xl mt-4'>
                                    <img src={items.icon} className='w-12 h-12 object-contain' />
                                    <div className="flex flex-col gap-1 flex-1">
                                        <div className='flex gap-2'>
                                            <span className={clsx('text-2xl leading-8 font-bold', items.color)}>{items.title}</span>
                                            {/* <img src={items.Arrow} /> */}
                                        </div>
                                        <span className='text-gray text-sm font-medium text-teachers'>{items.subtext}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white border-4 rounded-[24px]">
                         <div className="overflow-auto">
                            <div className='flex justify-between items-center p-4'>
                                <span className='text-[1.37rem] text-[#050506] font-medium'>Current Missions</span>
                                <div className='flex gap-4 items-center'>
                                <Select2
                                    placeholder="GRADE"
                                    value={
                                        gradeOptions.find((opt: any) => String(opt.value) === String(data.grade_id)) || null
                                    }
                                    onChange={(selected) => {
                                        const value = selected?.value ?? "";
                                        if (String(data.grade_id) === String(value)) return;
                                        const newData = { ...data, grade_id: value };
                                        setData(newData);
                                        searchRecord(newData);
                                    }}
                                    options={gradeOptions}
                                    isDisabled
                                    isClearable
                                />
                                <Button onClick={() => router.visit(route('teacher.assign-mission.index'))}>Assign New</Button>
                                </div>
                            </div>
                        <table className="w-full text-sm text-left rtl:text-right text-gray-700 mb-4">
                            {renderTableHeader()}
                            {renderTableBody()}
                        </table>
                    </div>
                    </div>
                </div>
                <div className="flex max-w-80 w-full flex-col gap-4 xl:mt-0 mt-4">
                    <div className='relative w-full bg-white flex flex-col justify-center items-center border-4 rounded-[24px] p-4'>
                        <div className="flex justify-center items-center">
                            <img src={currentUser.profile_image ?? Images.commonAvtarSquare} className='w-[273px] h-[282px] rounded-[24px] mt-4 mb-4' />
                        </div>
                        {Array.isArray(currentUser.current_grades) && currentUser.current_grades.length > 0 && (
                        <div className="absolute bottom-28 flex flex-wrap gap-2 px-4 py-1">
                            {currentUser.current_grades.map((item: string, index: number) => (
                            <div
                                key={index}
                                className="backdrop-blur bg-white/20 text-white px-5 py-1 rounded-full"
                            >
                                {item}
                            </div>
                            ))}
                        </div>
                        )}
                        <span className='text-2xl font-bold'>
                            {currentUser.first_name} {currentUser.last_name}
                        </span>
                        <span className='font-teachers text-xl font-normal'>{currentUser.school_name}</span>
                    </div>
                    <div className="w-full bg-white flex flex-col justify-center  border-4 rounded-[24px] p-4">
                         <span className='text-[1.375rem] font-medium mb-4'>Message Center</span>
                         {MessageCenter.map((item, idx) => (
                            <Link
                                href={route(item.routeName)} key={idx} className={clsx('flex items-center gap-4 mb-2 border-0 border-b-3 rounded-[50px] p-2', item.bg, item.border)}>
                                <div className={clsx(item.iconBg, 'p-2 rounded-full')}>
                                <img src={item.icon}  />
                                </div>
                                <span className={clsx('font-teachers font-semibold text-[1rem]', item.text)}>{item.title}</span>
                            </Link>
                         ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
