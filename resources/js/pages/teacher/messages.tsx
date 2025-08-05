import AppLayout from "@/layouts/app-layout";
import Images from "@/themes";
import { BreadcrumbItem } from "@/types";
import { Head } from "@inertiajs/react";
import React, { useState, useRef, useEffect, useCallback } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import isToday from "dayjs/plugin/isToday";
import isYesterday from "dayjs/plugin/isYesterday";
dayjs.extend(relativeTime);
dayjs.extend(isToday);
dayjs.extend(isYesterday);

// Helper to group messages by date
function groupMessagesByDay(messages: any[]) {
  const groups: { [key: string]: any[] } = {};
  messages.forEach((msg) => {
    const date = dayjs(msg.created_at); // msg.time should be a date string or timestamp
    let label = date.format("D MMMM YYYY");
    if (date.isToday()) label = "Today";
    else if (date.isYesterday()) label = "Yesterday";
    if (!groups[label]) groups[label] = [];
    groups[label].push(msg);
  });
  return groups;
}

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Messages', href: '/messages' }];

const PAGE_SIZE = 10;

export default function messages({messageNotification} : {messageNotification?: any;}) {
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const loaderRef = useRef<HTMLDivElement | null>(null);

    // Flatten and sort messages by date descending
    const sortedMessages = [...messageNotification].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );    
    const visibleMessages = sortedMessages.slice(0, visibleCount);
    const grouped = groupMessagesByDay(visibleMessages);

    // Infinite scroll logic
    const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
        const target = entries[0];
        if (target.isIntersecting && visibleCount < messageNotification.length) {
            setVisibleCount((prev) => prev + PAGE_SIZE);
        }
    }, [visibleCount, messageNotification.length]);

    useEffect(() => {
        const option = { root: null, rootMargin: "20px", threshold: 1.0 };
        const observer = new IntersectionObserver(handleObserver, option);
        if (loaderRef.current) observer.observe(loaderRef.current);
        return () => {
            if (loaderRef.current) observer.unobserve(loaderRef.current);
        };
    }, [handleObserver]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Messages" />

           <div className="bg-white border-4 rounded-3xl p-4">
            <div className="flex justify-start items-center">
                <span className="text-[20px]">Message</span>
            </div>
            <div className="mt-6">
                {Object.entries(grouped).map(([label, msgs]) => (
                    <div key={label}>
                        <span className="text-black">{label}</span>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            {msgs.map((items: any, idx: number) => {
                                const emojiKey = items.message_data?.emoji?.replace('.svg', '').replace('.png', '');
                                return (
                                    <div className="border-2 p-4 flex gap-8 rounded-xl" key={idx}>
                                        <div className="border-2 rounded-xl p-4">
                                            <img src={emojiKey && Images[emojiKey as keyof typeof Images] ? Images[emojiKey as keyof typeof Images] : undefined} />
                                        </div>
                                        <div className="w-full flex flex-col">
                                            <div className="flex justify-between items-center">
                                                <span className="bg-[#EBF6FF] text-[#1481DC] p-2 px-4 rounded-[50px]">
                                                    {items.principal_sender?.principal_first_name} {items.principal_sender?.principal_last_name}
                                                </span>
                                                <span className="text-[#767D89]">
                                                    {dayjs(items.created_at).fromNow()}
                                                </span>
                                            </div>
                                            <p className="mt-2">{items.message_data?.message}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            {/* Sentinel div for infinite scroll */}
            {visibleCount < messageNotification.length && (
                <div ref={loaderRef} className="h-8 flex justify-center items-center text-gray-400">
                    Loading more...
                </div>
            )}
           </div>
        </AppLayout>
    );
}