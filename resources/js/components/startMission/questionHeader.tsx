import Images from '@/themes';

interface Props {
    isWaiting: boolean;
    index: number;
    question: string;
    onExit: () => void;
}

export default function QuestionHeader({ index, question, onExit, isWaiting }: Props) {
    return (
        <div className="flex justify-between p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1481DC] font-teachers font-semibold text-white">
                <span className='text-[1.25rem]'>{index + 1}</span>
            </div>
            <div
                className="mb-2 text-center flex items-center text-[1.75rem] font-medium md:text-[1.5rem]"
                dangerouslySetInnerHTML={{ __html: question || '' }}
            />

            <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1481DC]"
                onClick={onExit}
                disabled={isWaiting}
            >
                <img src={Images.Cross} alt="Close" />
            </button>
        </div>
    );
}
