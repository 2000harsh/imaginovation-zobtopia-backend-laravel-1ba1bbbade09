export default function GroupHeader({ intervention, otherData }: { intervention: any, otherData: any }) {
    return (
        <div className="flex md:flex-row flex-col gap-8 rounded-3xl border-4 bg-white p-4">
            <div className="md:w-40 w-full md:h-70% flex flex-col items-center justify-center bg-[#D6EBFF] rounded-2xl border border-b-3 border-r-3 border-[#2196F3] shadow-md">
                <span className="text-[1.375rem] font-semibold text-black">{`${intervention?.grade?.grade_name}`}</span>
                <span className="text-[1rem] font-teachers text-[#464B53]">Grade</span>
            </div>
            <div className="flex w-full flex-col gap-2">
                <span className="text-[1.5rem] font-semibold">{intervention?.group_name ?? ''}</span>
                <div className="grid md:grid-cols-3 grid-cols-2 gap-4">
                    <div className="flex flex-col items-center justify-center rounded-xl border-1 bg-[#F0F0F5] p-4">
                        <span className="text-[1rem] font-medium font-teachers">{intervention?.students_count ?? 0}</span>
                        <span className="text-[#666666] font-teachers font-medium text-[0.875rem]">Total Students</span>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-xl border-1 bg-[#F0F0F5] p-4">
                        <span className="text-[1rem] font-medium font-teachers">{otherData?.average_score ?? 0}</span>
                        <span className="text-[#666666] font-teachers font-medium text-[0.875rem]">Average Score</span>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-xl border-1 bg-[#F0F0F5] p-4">
                        <span className="text-[1rem] font-medium font-teachers">{otherData?.need_support ?? 0}</span>
                        <span className="text-[#666666] font-teachers font-medium text-[0.875rem]">Need Support</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
