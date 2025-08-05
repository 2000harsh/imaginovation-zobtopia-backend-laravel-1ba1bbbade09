import axios from 'axios';
import { messaging } from '@/firebase';
import { getToken, onMessage } from 'firebase/messaging';
import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';

export default function WebNotification(){
    const { url } = usePage();
    const userType = url?.split('/')[1] || '';
    
    const page = usePage();
    const { vapidKey } = page.props as any;

    //const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
    
    // to store fcm token for the logged in user and show notification
    useEffect(() => {
        // Skip if it's the admin panel
        if (userType === 'admin') return;
        
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/firebase-messaging-sw.js').then((registration) => {
                getToken(messaging, {
                    vapidKey,
                    serviceWorkerRegistration: registration,
                }).then((currentToken) => {
                    if (currentToken) {
                        axios.post(`/${userType}/fcm-token`, {
                            token: currentToken,
                            user_type: userType,
                        }).then(res => {
                            console.log('Response from backend:', res.data);
                        }).catch(err => {
                            console.error('Error sending token:', err);
                        });
                    }else {
                        console.warn('No FCM token retrieved');
                    }
                }).catch(err => {
                    console.error('FCM token error:', err);
                });

                // Listen for messages while app is open
                onMessage(messaging, (payload) => {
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
    }, [userType]);

    return null;
}