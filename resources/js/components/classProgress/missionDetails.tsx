import Images from '@/themes';
import React from 'react'

const MissionDetails = ({ assignedMission }: { assignedMission: any }) => {

    const total = assignedMission?.group?.students?.length ?? 0;
    const completed = assignedMission?.group_mission_statestics?.length ?? 0;
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(assignedMission.due_date));
    const [hours, minutes] = (assignedMission?.task_time?.split(':') ?? ['0', '0']).map(Number);
    const totalMinutes = hours * 60 + minutes;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Due Date */}
                    <div className="flex items-center rounded-xl bg-[#EAF6FF] p-4">
                        <div className="mr-3 text-2xl text-[#007BDB]">
                            <img src={Images.Studentclendr} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-[#007BDB]">Due Date</p>
                            <p className="text-base font-semibold text-[#007BDB]">{formattedDate}</p>
                        </div>
                    </div>

                    {/* Time */}
                    <div className="flex items-center rounded-xl bg-[#EAF6FF] p-4">
                        <div className="mr-3 text-2xl text-[#007BDB]">
                            <img src={Images.teacherClock} className='w-7' />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-[#007BDB]">Time</p>
                            <p className="text-base font-semibold text-[#007BDB]">{totalMinutes ?? ''} Minutes</p>
                        </div>
                    </div>

                    {/* Assigned to */}
                    <div className="flex items-center rounded-xl bg-[#EAF6FF] p-4">
                        <div className="mr-3 text-2xl text-[#007BDB]">
                            <img src={Images.teacherChecklist} className='w-7' />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-[#007BDB]">Assigned to</p>
                            <p className="text-base font-semibold text-[#007BDB]">{total}</p>
                        </div>
                    </div>

                    {/* Number of Tasks */}
                    <div className="flex items-center rounded-xl bg-[#EAF6FF] p-4">
                        <div className="mr-3 text-2xl text-[#007BDB]">
                            <img src={Images.teacherGroups} className='w-7' />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-[#007BDB]">Number of Tasks</p>
                            <p className="text-base font-semibold text-[#007BDB]">{assignedMission?.mission?.questions?.length ?? 0}</p>
                        </div>
                    </div>
                </div>
  )
}

export default MissionDetails;
