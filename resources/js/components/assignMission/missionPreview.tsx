// components/MissionPreview.tsx
import { cn } from '@/lib/utils';
import Images from '@/themes';

interface MissionPreviewProps {
    questions: {
        id: number;
        question_number: number;
        question_image: string;
        question: string;
    }[];
}

export default function MissionPreview({ questions }: MissionPreviewProps) {
    return (
        <div className="h-75 overflow-y-auto">
            {questions?.slice(0, 10).map((q, index) => (
                <div key={q.id} className="mb-4 p-2 lg:px-8 px-2">
                    <div className="rounded-[14px] bg-[#f0f0f0] p-4">
                        <div className="flex gap-4">
                            <div className="rounded-[16px] bg-[#F0F0F5] border-1 border-b-3 border-r-3 border-[#9197A1] p-4 text-white">
                                <span className='text-black text-[18px]'>
                                    {String(q.question_number).padStart(2, '0')}
                                </span>
                            </div>
                            <div className="w-full rounded-[16px] bg-[#F0F0F5] border-1 border-b-3 border-r-3 border-[#9197A1] p-4 text-black">
                                <div
                                    className="text-[18px]"
                                    dangerouslySetInnerHTML={{ __html: q?.question || '' }}
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex lg:flex-row flex-col gap-4">
                            <div className="align-center flex lg:w-[78%] w-full justify-center rounded-[24px] bg-white lg:p-8 p-4">
                                <img
                                    className='w-full max-w-[480px] h-auto object-contain'
                                    src={q.question_image}
                                    alt={`Question ${q.question_number}`}
                                />
                            </div>
                            <div className="lg:w-[22%] w-full">
                                {q?.options?.map((o: any, index: number) => (
                                    <li
                                        key={index}
                                        className={cn(
                                            'mb-2 list-none rounded-[12px] bg-white border-2 p-2 text-center font-bold cursor-pointer',
                                            o.is_correct ? 'bg-[#89F689] text-black' : 'bg-white'
                                        )}
                                    >
                                        {o.option}
                                    </li>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
