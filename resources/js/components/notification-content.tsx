import Images from '@/themes';
import { format, isToday, isYesterday, parseISO } from 'date-fns';
import { usePage } from '@inertiajs/react';

type Notification = {
    description: string;
    created_at: string; // ISO string
    type: string;
};

const notificationHistory = [
    {
        icon: Images.NotifyIcon1,
        title: `John completed the 'Addition Basics' activity!`,
        time: '10 min ago',
    },
        {
        icon: Images.NotifyIcon2,
        title: `New mission added to the library.`,
        time: '2 hour ago',
    },
        {
        icon: Images.NotifyIcon1,
        title: `Liam completed 'Multiplication Basics' activity!`,
        time: '10 hour ago',
    },
        {
        icon: Images.NotifyIcon2,
        title: `John completed the 'Addition Basics' activity!`,
        time: '2:32 pm',
    },
        {
        icon: Images.NotifyIcon1,
        title: `John completed the 'Addition Basics' activity!`,
        time: '10:26 am',
    },
]

export function NotificationContent() {
    const { notifications } = usePage().props as unknown as { notifications: Notification[] };

    const grouped: Record<string, Notification[]> = {
        Today: [],
        Yesterday: [],
        Previous: [],
    };

    notifications.forEach(notification => {
        const date = parseISO(notification.created_at);
        if (isToday(date)) {
            grouped.Today.push(notification);
        } else if (isYesterday(date)) {
            grouped.Yesterday.push(notification);
        } else {
            grouped.Previous.push(notification);
        }
    });

    const renderGroup = (label: string, items: Notification[]) => (
        items.length > 0 && (
            <>
                <span className='font-semibold text-[14px] mt-2 block'>{label}</span>
                {items.map((item, index) => {
                    const time = isToday(parseISO(item.created_at)) || isYesterday(parseISO(item.created_at))
                        ? format(parseISO(item.created_at), 'p') // e.g., 2:32 PM
                        : format(parseISO(item.created_at), 'dd MMM yyyy, p'); // e.g., 26 Jul 2025, 10:26 AM
                    const iconSrc = Images.NotifyIcon1;
                    return (
                        <div key={index} className='flex justify-between items-center gap-3 border-1 rounded-xl p-2 mt-2'>
                            <img src={iconSrc} className='bg-white w-6 h-6' />
                            <span className='text-[16px] flex-1'>{item.description}</span>
                            <span className='text-[12px] text-[#767D89]'>{time}</span>
                        </div>
                    );
                })}
            </>
        )
    );
    return (
        <>
           <div className='px-2 max-h-90 overflow-auto'>
                <div className='flex justify-between items-center my-2'>
                    <span className='font-bold text-[18px]'>Notification</span>
                    <span className='text-[#1481DC] text-[14px] cursor-pointer'>Clear All</span>
                </div>
                <div className='border-1 mb-2'></div>
                {/* <span className=''>Today</span>
                {notificationHistory.map((items) => (
                    <div className='flex justify-between items-center gap-3 border-1 rounded-xl p-2 mt-2'>
                        <img src={items.icon} className='bg-white' />
                        <span className='text-[16px]'>{items.title}</span>
                        <span className='text-[12px] text-[#767D89]'>{items.time}</span>
                    </div>
                ))} */}
                {renderGroup('Today', grouped.Today)}
                {renderGroup('Yesterday', grouped.Yesterday)}
                {renderGroup('Previous', grouped.Previous)}
           </div>
        </>
    );
}
