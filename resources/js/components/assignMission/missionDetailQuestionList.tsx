import clsx from 'clsx';

const MissionQuestions = [
    {
        index: '01',
        question: 'name ?',
        Options: ['A', 'B', 'C', 'D'],
    },
    {
        index: '02',
        question: 'age ?',
        Options: ['01', '02', '03', '04'],
    },
    {
        index: '03',
        question: 'Phone ?',
        Options: ['000', '111', '222', '333'],
    },
];

const MissionDetailQuestionList = ({ questions }: { questions: any[] }) => {
    return (
        <div>
            {questions?.map((q: any) => (
                <div className="mb-4" key={q.id}>
                    <div className="rounded-3xl border-4 bg-white p-4">
                        <div className="flex gap-4">
                            <div className="rounded-[16px] border-1 border-r-3 border-b-3 border-[#9197A1] bg-[#F0F0F5] p-4 text-white">
                                <span className="text-[18px] text-black">{String(q.question_number).padStart(2, '0')}</span>
                            </div>
                            <div className="w-full rounded-[16px] border-1 border-r-3 border-b-3 border-[#9197A1] bg-[#F0F0F5] p-4 text-black">                                
                                <div
                                    className="text-[18px]"
                                    dangerouslySetInnerHTML={{ __html: q?.question || '' }}
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex lg:flex-row flex-col gap-4">
                            <div className="align-center flex lg:w-[78%] w-full justify-center rounded-[12px] border-1 bg-[#f0f0f0] p-8">
                                <img
                                    className="h-[7.5rem] w-[31rem] object-fill"
                                    src={q.question_image ?? ''}
                                    alt={`Question ${q.question_number}`}
                                />
                            </div>
                            <div className="lg:w-[22%] w-full">
                                {q?.options?.map((option: any, optIndex: number) => {
                                    const isCorrect = option?.is_correct == 1 || option?.is_correct === true || option?.is_correct === '1';
                                    return (
                                        <li
                                            key={optIndex}
                                            className={clsx(
                                                'mb-2 cursor-pointer list-none rounded-[14px] text-black border-2 p-2 text-center font-semibold',
                                                isCorrect ? 'bg-white border-[#89F689] ' : ' bg-[#f0f0f0] border-[#E0E0EB]',
                                            )}
                                        >
                                            {option?.option ?? ''}
                                        </li>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MissionDetailQuestionList;
