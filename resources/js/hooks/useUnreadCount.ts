import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

type UnreadCounts = {
  unreadWebNotificationCount: number;
  unreadMessageCount: number;
};

export function useUnreadCount() {
    const page = usePage();
    const url = page.url;
    const prefix = url?.split('/')[1] || '';

    const [counts, setCounts] = useState<UnreadCounts>({
        unreadWebNotificationCount: 0,
        unreadMessageCount: 0,
    });
    
    useEffect(() => {
        let isMounted = true;

        const fetchCount = async () => {
            try {
                const routeName = `${prefix}.web-notifications.unread-count`;
                const res = await fetch(route(routeName));
                const data = await res.json();

                const [notificationsRes, messagesRes] = await Promise.all([
                    fetch(route(`${prefix}.web-notifications.unread-count`)),
                    fetch(route(`${prefix}.messages.unread-count`)),
                ]);

                const [notificationsData, messagesData] = await Promise.all([
                    notificationsRes.json(),
                    messagesRes.json(),
                ]);
                
                if (isMounted) {
                    setCounts({
                        unreadWebNotificationCount: notificationsData.unread_count ?? 0,
                        unreadMessageCount: messagesData.unread_count ?? 0,
                    });
                }
            } catch (err) {
                console.error('Failed to fetch unread count', err);
            }
        };

        fetchCount();
        const interval = setInterval(fetchCount, 30000); // every 30s

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    return counts;
}
