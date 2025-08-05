import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'My Victory', href: '/my-victory' }];

const OverallProgress = [
    {
        key: 'total_power',
        img: Images.Progress1,
        title: 'Total Star Power',
        getAchievementText: (value: number) => `${value} stars earned`,
    },
    {
        key: 'minute_master',
        img: Images.Progress2,
        title: 'Minute Master',
        getAchievementText: (timeString: string) => {
            const time = typeof timeString === 'string' ? timeString : '00:00:00';
            const parts = time.split(':').map(Number); // [HH, MM, SS]
            const hours = parts[0] || 0;
            const minutes = parts[1] || 0;
            const seconds = parts[2] || 0;

            const totalMinutes = hours * 60 + minutes;

            if (totalMinutes === 0) {
                return `${seconds} seconds completed`;
            } else {
                const paddedSeconds = seconds.toString().padStart(2, '0');
                return `${totalMinutes}:${paddedSeconds} minutes completed`;
            }
        },
    },
    {
        key: 'unstoppable_force',
        img: Images.Progress3,
        title: 'Unstoppable Force',
        getAchievementText: (value: number) => `${value} streaks completed`,
    },
];

const SpecialAchievements = [
    {
        key: 'lightning_legend',
        img: Images.Progress1,
        title: 'Lightning Legend Ace',
        getAchievementText: (value: number) => `${value} Achieving 100% accuracy in a Quest.`,
    },
    {
        key: 'level_up_leader',
        img: Images.Progress2,
        title: 'Level Up Leader',
        getAchievementText: (value: number) => `${value} Achieving 100% accuracy in a Quest.`,
    },
    {
        key: 'training_titan',
        img: Images.Progress3,
        title: 'Training Titan',
        getAchievementText: (value: number) => `${value} Solve Quests quickly to earn Speed Solver Vault.`,
    },
];

export default function myVictory({ achievements, recentVictories }: { achievements: any; recentVictories: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Victory" />

            <div className="mb-8 h-30">
                <div className="relative">
                    <img src={Images.StudentVictory} className="absolute" />
                    <img src={Images.ZobtoDoodle} className="absolute right-0 lg:right-20" />
                </div>
            </div>

            <div className="mt-18 w-full flex-col flex-row gap-4 lg:flex">
                <div className="flex w-full flex-col gap-4">
                    <div className="w-full rounded-xl border border-4 bg-white p-4">
                        <span className="text-[1.375rem] font-medium text-[#050506]">Overall Progress</span>
                        <div className='max-h-90 overflow-auto'>
                            {OverallProgress.map((item) => (
                                <div className="mt-4 flex items-center gap-8 rounded-lg border-2 bg-[#f9f9fb] p-4">
                                    <div>
                                        <img src={item.img} className="h-16 w-16" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-teachers text-[1.125rem] font-semibold">{item.title}</span>
                                        <span className="font-teachers font-regular text-[1rem]">
                                            {item.getAchievementText(achievements[item.key] || 0)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="w-full rounded-xl border border-4 bg-white p-4">
                        <span className="text-[1.375rem] font-medium text-[#050506]">Special Achievements</span>
                        <div className='max-h-90 overflow-auto'>
                            {SpecialAchievements.map((item) => (
                                <div className="mt-4 flex items-center gap-8 rounded-lg border-2 bg-[#f9f9fb] p-4">
                                    <div>
                                        <img src={item.img} className="h-16 w-16" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-teachers text-[1.125rem] font-semibold">{item.title}</span>
                                        <span className="font-teachers font-regular text-[1rem]">
                                            {item.getAchievementText(achievements[item.key] || 0)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-4 w-full rounded-xl border border-4 bg-white p-4 lg:mt-0">
                    <span className="text-[1.375rem] font-medium text-[#050506] flex mb-4">Recent Victories</span>
                    <div className='max-h-190 overflow-auto'>
                        {recentVictories && recentVictories.length > 0 ? (
                            recentVictories.map((item: any, index: number) => {
                                const imgSrc = Images[item.img as keyof typeof Images];
                                return (
                                    <div key={index} className="mt-4 flex items-center gap-8 rounded-lg border-2 bg-[#f9f9fb] p-4">
                                        <div>
                                            <img src={imgSrc} className="h-16 w-16" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-teachers text-[1.125rem] font-semibold">{item.title}</span>
                                            <span className="font-teachers font-regular text-[1rem]">{item.achievements}</span>
                                            <span className="font-teachers mt-1 text-[#767D89]">{item.time}</span>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="font-teachers rounded-lg border-2 bg-[#f9f9fb] p-4 py-8 text-center text-[#767D89]">
                                No recent victories found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
