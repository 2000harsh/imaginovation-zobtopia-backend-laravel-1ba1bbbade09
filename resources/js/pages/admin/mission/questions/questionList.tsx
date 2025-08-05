import Images from '@/themes';
import { cn } from '@/lib/utils';

interface Option {
    option: string | number;
    is_correct: boolean;
}

interface QuestionCardProps {
    index: number;
    question: string;
    question_image: string;
    options: Option[]
}


const QuestionCard: React.FC<QuestionCardProps> = ({ index, question, options, question_image }) => {
    return (
        <div className="mb-4 p-2">
            <div className="rounded-[24px] bg-[#f0f0f0] p-4">
                <div className="flex gap-4">
                    <div className="rounded-[16px] bg-[#F0F0F5] border-1 border-b-3 border-r-3 border-[#9197A1] p-4 text-black">
                        {String(index).padStart(2, '0')}
                    </div>
                    <div className="w-full rounded-[16px] bg-white p-4 text-black">
                        <div
                            className="prose max-w-none text-black"
                            dangerouslySetInnerHTML={{ __html: question || '' }}
                        />
                    </div>
                </div>
                <div className="mt-4 flex lg:flex-row flex-col gap-4">
                    <div className="align-center flex lg:w-[78%] w-full justify-center rounded-[24px] bg-white p-8">
                        <img className='h-[120px] w-[480px]' src={question_image ?? Images.noImageAvailable} alt="question" />
                    </div>
                    <div className="lg:w-[22%] w-full">
                        {options?.map((option: Option, idx: number) => (
                            <li
                                key={idx}
                                className={cn(
                                    'mb-2 list-none rounded-[12px] border-2 p-2 text-center font-bold cursor-pointer',
                                    option.is_correct ? 'bg-[#89F689] text-black' : 'bg-white'
                                )}
                            >
                                {option.option}
                            </li>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

interface QuestionListProps {
    questions: {
        question: string;
        question_image: string;
        options: Option[];
    }[];
}

const QuestionList: React.FC<QuestionListProps> = ({ questions }) => {
    console.log(questions)
    return (
        <div>
            {questions?.map((q, idx) => (
                <QuestionCard key={idx} index={idx + 1} question={q.question} options={q.options} question_image={q.question_image} />
            ))}
        </div>
    );
};

export default QuestionList;
