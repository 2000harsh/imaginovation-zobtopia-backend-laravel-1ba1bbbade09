import Images from '@/themes';
import clsx from 'clsx';

const CommonMistake = ({ maxPercentage, questions }: any) => {
    console.log('questions', questions)
    return (
        <div className="flex w-full flex-col">
            <div className="flex md:flex-row flex-col w-[100%] justify-between items-center rounded-3xl bg-[#F9F9FB] p-4 py-8 mb-2">
                <div>
                    <span className='font-medium md:text-[22px] text-[16px]'>Common Mistakes</span>
                </div>
                <div>
                    {maxPercentage > 0 && <span className="rounded-[16px] md:text-[1.125rem] text-[12px] flex md:mt-0 mt-2 border-1 border-r-3 border-b-3 border-[#F17B00] bg-[#FFE3BE] p-4 font-teachers font-semibold">
                        {maxPercentage > 0 ? `${maxPercentage}% of students struggled with Below Tasks.` : ''}
                    </span>
                    }
                </div>
            </div>

            {questions?.map((question: any, index: number) => (
                <div className="rounded-[16px] bg-[#F2F9FE] p-4 mt-4">
                    <div key={index}>
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1481DC] text-white">
                                <span className='font-semibold font-teachers text-[1.25rem]'>{index + 1}</span>
                            </div>
                            <div
                                className="mb-2 text-center flex items-center text-[1.75rem] font-medium md:text-[28px]"
                                dangerouslySetInnerHTML={{ __html: question?.question || '' }}
                            />
                            <span className="w-12" />
                        </div>
                        <div className="my-6 flex justify-center">
                            <img src={question?.question_image ?? Images.PracticeQuestionColor} alt="Practice Question" className="h-[105px] w-[500px]" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-8 z-99">
                            {question?.options?.map((opt: any) => {
                                const selectedOptionId = question?.group_mission_history?.group_mission_question_option_id;
                                const isSelected = selectedOptionId === opt?.id;
                                const isCorrectOption = opt?.is_correct === 1;
                                const isIncorrectSelected = isSelected && !isCorrectOption;
                                const isCorrectSelected = isSelected && isCorrectOption;
                                const isFraction = opt?.text?.includes('/');

                                const borderColor = clsx({
                                    'border-[#11AB40]': isCorrectOption,     // Green: Correct answer or selected correct
                                    'border-[#F54957]': isIncorrectSelected,                      // Red: Wrong selected
                                    'border-gray-300': !isCorrectSelected && !isIncorrectSelected // Default gray
                                });

                                const textColor = clsx({
                                    'text-[#11AB40]': isCorrectOption,
                                    'text-[#F54957]': isIncorrectSelected,
                                    'text-black': !isCorrectSelected && !isIncorrectSelected,
                                });
                                return (
                                    <button
                                        key={opt?.id}
                                        type="button"
                                        className={clsx(
                                            'w-full cursor-pointer rounded-[10px] bg-[#fff] text-[18px] border-2 px-4 py-2 text-center',
                                            borderColor,
                                            textColor,
                                            'opacity-60 cursor-not-allowed'
                                        )}
                                        disabled={true}
                                    >
                                        {isFraction ? (
                                            <span className="inline-block leading-[1]">
                                                <div>{opt?.text?.split('/')[0]}</div>
                                                <div className="w-full border-t-2" />
                                                <div>{opt?.text?.split('/')[1]}</div>
                                            </span>
                                        ) : (
                                            <span className="block my-2">
                                                {opt?.option ?? ''}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
};

export default CommonMistake;
