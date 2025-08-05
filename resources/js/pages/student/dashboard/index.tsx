import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import clsx from 'clsx';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: '', href: '/dashboard' }];

export default function Dashboard({ quote, missions, victoryVault }: { quote?: any, missions?: any, victoryVault?: any }) {
    const page = usePage();
    const { auth } = page.props as any;
    const currentUser = auth.student;   
    
    const CircularText = ({ text }: { text: string }) => {
        return (
            <div className="flex items-center justify-center -rotate-90 select-none">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                    <defs>
                    <path
                        id="circlePath"
                        d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0"
                    />
                    </defs>
                    <text fill="black" fontSize="18" fontFamily="Lexend Deca" className="text-2xl font-bold text-black">
                        <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
                            {text}
                        </textPath>
                    </text>
                </svg>
            </div>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="-m-6 -mt-12 xl:min-h-200 lg:min-h-280 md:min-h-320 min-h-320">
                <div className="relative -top-10 left-3 size-100 flex flex-col items-center justify-center select-none ">
                    <img
                        src={Images.AvatarBackgroundDashboard}
                        className="absolute top-0 left-0 w-full h-full object-contain"
                        alt="Dashboard Title Background"
                    />
                    <div className="relative z-1 w-full h-full flex flex-col items-center justify-center">
                        <div className="w-60 h-60 flex flex-col items-center justify-center pointer-events-none select-none">
                            <CircularText text={`Welcome, ${auth?.full_name ?? 'Super Student'}`} />
                            <div className="w-40 h-40 rounded-full overflow-hidden absolute flex flex-col items-center justify-center p-2">
                                <img
                                    src={Images.AvatarOuter}
                                    className="absolute top-0 left-0 w-full h-full object-contain"
                                    alt="Dashboard Avatar Outer"
                                />
                                <div className="w-full h-full rounded-full relative overflow-hidden bg-white">
                                    <div className="bg-radial-overlay w-full h-full rounded-full relative overflow-hidden">
                                        <img
                                            src={currentUser.profile_image ?? Images.studentAvatar}
                                            className="absolute top-0 left-0 w-full h-full object-contain"
                                            alt="Dashboard Avatar"
                                        />
                                    </div>    
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 -mt-4">
                            <Button onClick={() => router.visit(route('student.profile.edit.theme'))} className="text-sm">Edit Theme</Button>
                            <Button onClick={() => router.visit(route('student.profile.edit.avatar'))} className="text-sm">Edit Avatar</Button>
                        </div>
                    </div>
                </div>

                <div className="absolute xl:top-0 lg:top-50 md:top-80 top-80 right-0 w-[35rem] xl:w-[50rem] h-[20.625rem] flex flex-col items-end select-none ">
                    <img
                        src={Images.DashboardVictory}
                        className="object-contain"
                    />
                    <div className="absolute top-[45%] left-[35%] xl:left-[55%] z-1"> 
                        <img
                            src={Images.VictoryVaultTitle}
                            className="object-contain mx-auto mb-4"
                        />
                        
                        <div className="flex gap-6 h-32">
                            <div className="w-24 h-27 gap-[10px] border-[#D7D7D7] border-r-3 border-b-3 pt-2 pb-2 rounded-tl-[6.25rem] rounded-tr-[7.5rem] rounded-br-[10rem] rounded-bl-[7.5rem] flex flex-col items-center justify-center bg-[#E3E5E859] self-start">
                                <img src={Images.Progress1} className="w-7.5" />
                                <div className="flex flex-col justify-center text-center">
                                    <span className="font-teachers font-medium text-center text-sm text-black">{victoryVault.total_power}</span>
                                    <span className="font-teachers font-medium text-center text-sm text-black flex flex-col">Earned</span>
                                </div>
                            </div>
                            <div className="w-24 h-27 opacity-100 gap-[10px] border-r-[3px] border-b-[3px] border-solid border-[#D7D7D7] pt-2 pb-2 rounded-tl-[7.5rem] rounded-tr-[7.5rem] rounded-br-[100px] rounded-bl-[100px] flex flex-col items-center justify-center bg-[#E3E5E859] self-end">
                                <img src={Images.Progress2} className="w-7.5" />
                                <div className="flex flex-col justify-center text-center">
                                    <span className="font-teachers font-medium text-center text-sm text-black">{victoryVault.minute_master}</span>
                                    <span className="font-teachers font-medium text-center text-sm text-black flex flex-col">Earned</span>
                                </div>
                            </div>
                            <div className="w-24 h-27 opacity-100 gap-[10px] border-r-[3px] border-b-[3px] border-solid border-[#D7D7D7] pt-2 pb-2 rounded-tl-[7.5rem] rounded-tr-[6.25rem] rounded-br-[7.5rem] rounded-bl-[10rem] flex flex-col items-center justify-center bg-[#E3E5E859] self-center">
                                <img src={Images.Progress3} className="w-7.5" />
                                <div className="flex flex-col justify-center text-center">
                                    <span className="font-teachers font-medium text-center text-sm text-black">{victoryVault.unstoppable_force}</span>
                                    <span className="font-teachers font-medium text-center text-sm text-black flex flex-col">Earned</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute left-0 xl:bottom-0 lg:bottom-80 md:bottom-80 bottom-85 w-110 xl:w-136 select-none">
                    <img
                        src={Images.DashboardSparquote}
                        className="w-full h-full object-contain select-none pointer-events-none"
                    />             
                    {quote && (  
                    <div className="absolute z-9 rotate-18 top-[35%] left-[25%] w-65 flex justify-center">
                        <span className="font-bold font-teachers text-theme text-4xl w-7">“</span>
                        <p className="font-bold font-teachers md:text-base lg:text-text-xl xl:text-2xl text-center leading-8">
                            "{' '}
                            {quote?.description
                                ? quote?.description
                                : 'absolute xl:w-160 xl:h-85 xl:bottom-[-25px] xl:left-[-25px] lg:w-130 lg:h-65 lg:bottom-[-30px] lg:left-[-30px] md:bottom-[30px] md:left-[-30px] md:w-130'}{' '}
                            "
                        </p>
                        <span className="font-bold font-teachers text-theme text-4xl w-7 self-end">”</span>
                    </div>   
                    )}             
                </div>

                {missions && missions.length > 0 && (
                <div className="absolute right-0 bottom-0 w-110 xl:w-136">
                    <img src={Images.DashboardPowerPlays} className="ml-auto" />
                    <div className="absolute max-h-50 overflow-auto z-1 left-0 xl:top-20 lg:top-12 md:top-10 top-10 right-0 bottom-0 flex flex-col justify-start px-3 max-w-80 xl:max-w-100 mx-auto mt-10 xl:mt-5">
                        {missions?.map((mission: any, index: number) => {
                            const id = `mission-${index}`;
                            const statistics = mission.group_mission_statestics?.[0];

                            const percentage = statistics
                                ? statistics.percentage ?? Math.round((statistics.correct_answers / statistics.total_questions) * 100)
                                : null;

                            let borderColor = 'border-gray-200';
                            let bgColor = 'bg-gray-100';
                            let textColor = 'text-gray-700';
                            let checked = false;

                            if (percentage !== null) {
                                if (percentage >= 80) {
                                    borderColor = 'border-[#11AB40]'; // green
                                    bgColor = 'bg-[#E2F5E8]';
                                    textColor = 'text-[#11AB40]';
                                    checked = true;
                                } else {
                                    borderColor = 'border-[#FFC107]'; // yellow
                                    bgColor = 'bg-[#FFF9E5]';
                                    textColor = 'text-[#FFC107]';
                                }
                            }

                            const handleClick = () => {
                                if(percentage !== null){
                                    router.visit(route('student.my-mission.review-mission', { id: mission.id }));
                                }else{
                                    router.visit(route('student.my-mission.start-mission', { id: mission.id }));    
                                }
                            };

                            return (
                                <div key={id} className="flex items-center gap-2">
                                    <div className="relative mt-2">
                                        <input
                                            type="checkbox"
                                            id={id}
                                            checked={checked}
                                            readOnly
                                            className={clsx(
                                                'peer h-5 w-5 cursor-pointer appearance-none rounded-full border',
                                                checked
                                                    ? 'border-[#11AB40] bg-[#11AB40]'
                                                    : percentage !== null
                                                    ? 'border-[#FFC107] bg-white'
                                                    : 'border-gray-400 bg-white'
                                            )}
                                        />
                                        <img
                                            src={Images.Thunder}
                                            alt="thunder"
                                            className="pointer-events-none absolute top-1 left-1/2 hidden h-3 w-3 -translate-x-1/2 transform peer-checked:block"
                                        />
                                    </div>
                                    <label
                                        htmlFor={id}
                                        onClick={handleClick}
                                        className={clsx(
                                            'font-teachers font-medium mb-1 flex-1 cursor-pointer rounded-lg border-r-2 border-b-2 p-2 xl:p-3 text-sm transition-all duration-150',
                                            borderColor,
                                            bgColor,
                                            textColor
                                        )}
                                    >
                                        {mission.mission_name}
                                    </label>
                                </div>
                            );
                        })}
                    </div>
                </div>
                )}
            </div>
        </AppLayout>
    );
}
