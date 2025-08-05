import Images from '@/themes';
import React, { useMemo } from 'react';

interface Mission {
  id: number | string;
  world_name: string;
  stage_name: string;
  mission_name: string;
  image?: string;
}

interface MissionPreviewSectionProps {
  missions: Mission[];
}
export default function MissionPreviewSection({
  missions,
}: MissionPreviewSectionProps) {
  const sections = useMemo(() => {
    const grouped: Record<string, Mission[]> = {};

    missions?.forEach((m) => {
      const key = `${m.world_name}:::${m.stage_name}`;
      (grouped[key] ??= []).push(m);
    });

    return Object.values(grouped);
  }, [missions]);

  if (sections.length === 0) return null;

  return (
    <>
      {sections.map((sectionMissions) => {
        const { world_name, stage_name } = sectionMissions[0];

        return (
          <div
            key={`${world_name}-${stage_name}`}
            className="mb-8 rounded-3xl border-4 bg-white p-4"
          >
            <div className='flex md:flex-row flex-col justify-between items-center'>
              <div className='flex flex-col md:mb-0 mb-4'>
                <span className='text-[0.875rem] font-medium font-teachers'>{world_name}</span>
                <span className="text-[1.375rem] font-medium">{stage_name}</span>
              </div>
              <div>
                <span className='bg-[#F9F9FB] border-[#E3E5E8] border-1 border-b-3 border-r-3 p-3 rounded-[16px] text-[0.875rem] font-bold'>5 Reward Points per Questions</span></div>
            </div>

            <div className="my-6 grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4">
              {sectionMissions.map((mission) => (
                <div
                  key={mission.id}
                  className="flex w-full flex-col rounded-[24px] bg-[#F9F9FB] p-4"
                >
                  {mission.image && (
                    <img
                      src={mission.image}
                      className="object-contain"
                      alt={mission.mission_name}
                    />
                  )}
                  <span className="mt-4 text-center text-[1rem] font-medium">
                    {mission.mission_name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}
