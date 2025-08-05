import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import CreateOrUpdateStage from '@/pages/admin/mission/createOrUpdateStage'
import StageList from './stageList';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Missions',
        href: '/admin/mission',
    },
    {
        title: 'World Details',
        href: '/admin/school/',
    },
];

export default function View({
    mission,
    stages,
    grades,
    success,
    error,
    uid,
    standards,
}: {
    mission?: any;
    stages?: any;
    grades?: any;
    success?: any;
    error?: any;
    uid?: any;
    standards?: [];
}) {

    const renderEditOptions = () => {
        return (
            <Button asChild className='flex lg:justify-left justify-center'>
                <Link href={route('admin.mission.edit', { id: mission.id })}  >Edit World</Link>
            </Button>
        )
    };


    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="World Details" />
            <div>
                <form className="flex-row sm:flex flex-col p-6 items-center border-4 border-box rounded-3xl bg-white">
                    <div className="w-full lg:text-left text-center">
                        <div>
                            <span className="text-[26px] leading-8 font-bold text-black">{mission.world_name}</span>
                        </div>
                        <div className='gap-2 flex md:justify-normal justify-center'>
                            <span className="text-[16px] font-normal text-[#464B53]">{stages.length ?? 0} Stages</span>
                            <span className="mt-[-1rem] text-[36px] font-normal text-[#464B53]">&middot;</span>
                            <span className="text-[16px] font-normal text-[#464B53]">{mission.reward_points} Rewards Points</span>
                        </div>
                    </div>
                    {renderEditOptions()}
                </form>

                <div className='mt-6 bg-white  border-4 border-box rounded-3xl p-6'>
                    <CreateOrUpdateStage
                        title="Add Stage"
                        buttonText="Create New Stage"
                        worldId={mission?.id}
                        className='mb-6'
                        standards={standards}
                    />

                    {stages.map((stage: any) => (
                        <StageList
                            key={stage.id}
                            worldId={stage.world_id ?? null}
                            stage={stage}
                            grades={grades}
                            standards={standards}
                        />
                    ))}

                </div>
            </div>
        </AppLayout>
    );
}
