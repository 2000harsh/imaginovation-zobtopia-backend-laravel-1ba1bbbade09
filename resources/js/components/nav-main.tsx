import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import clsx from 'clsx';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const { url } = usePage();
    return (
        <SidebarGroup className="px-4 py-6">

            <SidebarMenu className="gap-4">
                {items.map((item) => {
                    const page = url.startsWith(item.href);
                    return (<SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                            asChild isActive={page}
                            tooltip={{ children: item.title }}
                        >
                            <Button variant="secondary" asChild
                                className={clsx(
                                    'h-13 justify-start px-4 border-black opacity-50',
                                    page ? 'opacity-100' : ''
                                )}

                            >
                                <Link href={item.href} prefetch
                                >
                                  {item.icon && item.icon}
                                    <span>{item.title}</span>
                                </Link>
                            </Button>
                        </SidebarMenuButton>
                    </SidebarMenuItem>)
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
