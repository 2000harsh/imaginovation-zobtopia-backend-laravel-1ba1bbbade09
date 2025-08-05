const InterventionMissionDetails = ({ statistic }: any) => {
    console.log('statistic', statistic)

    const time = statistic?.time_spent ?? '00:00:00';
    const [, minutes, seconds] = time.split(":");
    const formatted = `${parseInt(minutes).toString().padStart(2, '0')}:${seconds}`;
    return (
        <>
            <div className='p-4'>
                <div className='grid grid-cols-3 gap-4'>
                    <div className='bg-[#F0F0F5] flex items-center gap-4 p-2 rounded-[12px]'>
                        <div className='bg-[#E0E0EB] p-4 px-8 rounded-[8px]'><span className='text-[1.25rem] font-bold'>{statistic?.correct_answers ?? 0}</span></div>
                        <span className='text-[1.125rem] font-medium text-[#666666]'>Correct answer</span>
                    </div>
                    <div className='bg-[#F0F0F5] flex items-center gap-4 p-2 rounded-[12px]'>
                        <div className='bg-[#E0E0EB] p-4 px-8 rounded-[8px]'><span className='text-[1.25rem] font-bold'>1</span></div>
                        <span className='text-[1.125rem] font-medium text-[#666666]'>Number of Attempts</span>
                    </div>
                    <div className='bg-[#F0F0F5] flex items-center gap-4 p-2 rounded-[12px]'>
                        <div className='bg-[#E0E0EB] p-4 px-6 rounded-[8px]'><span className='text-[1.25rem] font-bold'>{formatted}</span></div>
                        <span className='text-[1.125rem] font-medium text-[#666666]'>Total time Spend</span>
                    </div>
                </div>
            </div>
            <hr />
        </>
    )
}

export default InterventionMissionDetails;
