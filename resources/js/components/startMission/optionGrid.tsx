import clsx from 'clsx';

interface Option {
    id: string;
    text: string;
}

interface Props {
    options: Option[];
    selected: string | null;
    onSelect: (optId: string) => void;
    showFeedback: boolean;
    correctOptionId: string | null;
    isWaiting: boolean;
}

export default function OptionGrid({
    options,
    selected,
    onSelect,
    showFeedback,
    correctOptionId,
    isWaiting,
}: Props) {
    return (
        <div className="grid md:grid-cols-2 grid-cols-1 gap-4 p-8 z-99">
            {options?.map((option) => {
                const isSelected = selected == option?.id;
                const isCorrect = option?.id == correctOptionId;

                const isIncorrectSelected = showFeedback && isSelected && !isCorrect;
                const isCorrectShown = showFeedback && isCorrect;

                const isActiveGreen = isSelected && !showFeedback && !isWaiting;

                const borderColor = clsx({
                    'border-[#9500F0]': isActiveGreen,
                    'border-[#11AB40]': isCorrectShown || isActiveGreen,
                    'border-[#F54957]': isIncorrectSelected,
                    'border-gray-300': !isCorrectShown && !isIncorrectSelected && !isActiveGreen,
                });

                const textColor = clsx({
                    'text-[#9500F0]': isActiveGreen,
                    'text-[#11AB40]': isCorrectShown || isActiveGreen,
                    'text-[#F54957]': isIncorrectSelected,
                    'text-black': !isCorrectShown && !isIncorrectSelected && !isActiveGreen,
                });

                const isFraction = option?.text?.includes('/');

                return (
                    <button
                        key={option?.id}
                        type="button"
                        onClick={() => onSelect(option?.id)}
                        className={clsx(
                            'w-full text-[1.25rem] fonot-regular cursor-pointer rounded-[10px] border-2 px-4 py-2 text-center',
                            borderColor,
                            isWaiting && 'opacity-60 cursor-not-allowed'
                        )}
                        disabled={isWaiting}
                    >
                        {isFraction ? (
                            <span className={clsx('inline-block leading-[1]', textColor)}>
                                <div>{option?.text?.split('/')[0]}</div>
                                <div className={clsx('w-full border-t-2', borderColor)} />
                                <div>{option?.text?.split('/')[1]}</div>
                            </span>
                        ) : (
                            <span className={clsx('block my-2', textColor)}>
                                {option?.text ?? ''}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
