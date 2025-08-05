import React from 'react';

export function StudentFields({ data }: { data: any }) {
    return (
        <>
            <StudentProfileBlock label="Current Grade" value={data.grade ? data.grade : '-'} />
            <StudentProfileBlock label="Teacher" value={data.grade ? data.grade : '-'} />
            <StudentProfileBlock label="School Name" value={data.school_name ? data.school_name : '-'} />
        </>
    );
}

export function TeacherFields({ data }: { data: any }) {
    return (
        <div className='flex w-full gap-4'>
            <ProfileBlock label="School Name" value={data.school_name} />
            <ProfileBlock label="Grade Level" value={data.current_grades} />
        </div>
    );
}

export function PrincipalFields({ data }: { data: any }) {
    return (
        <div className='w-full grid grid-cols-2 gap-4'>
            <ProfileBlock label="School Name" value={data?.school_name ?? ''} />
            <ProfileBlock label="Role" value="Principal" />
            <ProfileBlock label="Email" value={data.email ?? ''} />
            <ProfileBlock label="Phone" value={data.phone_number ?? ''} />
        </div>
    );
}

export function AdminFields({ data }: { data: any }) {
    return (
        <>
        <div className='w-full'>
            <div className='flex gap-4'>
                <ProfileBlock label="Name" value={data.name} />
                <ProfileBlock label="Email" value={data.email} />
            </div>
            <div>
                <ProfileBlock label="Phone" value={data.phone_number} />
            </div>
        </div>
                
        </>
    );
}

function ProfileBlock({ label, value }: { label: string; value?: string | number }) {
    return (
        <div className="mt-4 w-full rounded-2xl border-1 border-[#4C97FF] p-3 px-5">
            <span className="block text-sm text-[#464B53] font-teachers font-normal">{label}</span>
            <span className="block text-base font-teachers leading-6 font-medium text-[#050506]">{value ?? '-'}</span>
        </div>
    );
}
function StudentProfileBlock({ label, value }: { label: string; value?: string | number }) {
    return (
        <div className='mt-4 w-full rounded-[50px] border-1 border-[#9197A1] p-2 px-8'>
            <span className='text-[0.75rem] font-teachers font-regular text-[#767D89]'>{label}</span><br />
            <span className="text-[0.875rem] font-teachers font-medium text-[#767D89] leading-6">{value ?? '-'}</span>
        </div>
    )
}
