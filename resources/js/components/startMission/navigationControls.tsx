import Images from '@/themes';
import clsx from 'clsx';
import { JSX } from 'react';

interface Props {
    isWaiting: boolean;
    current: number;
    total: number;
    selected: string | null;
    onBack: () => void;
    onNext: () => void;
    feedback: JSX.Element;
}

export default function NavigationControls({ current, total, selected, onBack, onNext, feedback, isWaiting}: Props) {
    const isLast = current === total - 1;
    const disableNext = !selected || isWaiting;
    const disableBack = current === 0 || isWaiting;
    return (
        <div className="mt-2 mb-2 flex flex-col items-center justify-between md:gap-8 gap-2 px-4 sm:flex-row">
            {/* back */}
            <button
                type="button"
                disabled={disableBack}
                onClick={onBack}
                className={clsx(
                    'flex h-12 w-fit items-center justify-center gap-2 rounded-[100px] border px-3 py-2',
                    current === 0 ? 'cursor-not-allowed bg-gray-500 opacity-50' : 'cursor-pointer bg-black',
                )}
            >
                <img src={Images.previousArrowhite} className="h-4 w-4 sm:h-8 sm:w-8 md:h-6 md:w-6" />
            </button>

            {/* feedback icon */}
            <div className="h-auto sm:w-full md:w-220">{feedback}</div>

            {/* next */}
            <button
                type="button"
                disabled={disableNext}
                onClick={onNext}
                className={clsx(
                    'flex items-center gap-2 rounded-full px-1 py-1 transition-all',
                    selected === null ? 'cursor-not-allowed bg-[#5B6370] text-white' : 'bg-[#000000] text-white',
                )}
            >
                <span className="pl-2 text-base font-semibold">{isLast ? (isWaiting ? 'Submitting .....' : 'Submit') : (isWaiting ? 'Submitting .....' : 'Next')}</span>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                    <img src={Images.nextArrow} alt="Next" className="h-4 w-4" />
                </div>
            </button>
        </div>
    );
}
