import { Button } from '@/components/ui/button';
import { Progress } from 'antd'; // or your custom one
import PropTypes from 'prop-types';

const PracticeMissionCard = ({
    image,
    setLabel,
    title,
    correct,
    incorrect,
    total,
    progressPercent,
    attempt,
    onReattempt,
    onReview,
}: any) => {
    return (
        <div className='w-full xl:flex-row lg:flex flex-col gap-4 items-center bg-white border rounded-xl p-4'>
            <div>
                <img src={image} className='w-[250px] h-[200px]' alt={title} />
            </div>
            <div className='w-full flex flex-col md:mt-0 mt-4'>
                <span className='bg-[#C8E6FF] text-[#1481DC] w-fit p-2 px-8 rounded-[100px] mb-2'>
                    {setLabel}
                </span>
                <span className='w-full font-bold text-[18px] mb-2'>{title}</span>
                <div className="mb-2 flex flex-col gap-2 rounded-xl">
                    <div className="flex justify-between">
                        <span className="text-[16px] text-[#9500F0]">{correct} Correct</span>
                        <span className="text-[16px] text-[#767D89]">{incorrect} Incorrect</span>
                    </div>
                    <div className="flex justify-start">
                        <Progress percent={progressPercent} steps={(total == 0 ? 10 : total)} size={[30, 10]} showInfo={false} strokeColor="#9500F0" />
                    </div>
                </div>
                {(onReattempt || onReview) && (
                <div className='flex justify-between mt-4'>
                    {onReattempt && <Button onClick={onReattempt}>{attempt > 1 ? 'Re-Attempt' : 'Attempt'}</Button>}
                    {onReview && attempt > 1 && <Button variant='secondary' onClick={onReview}>Review</Button>}
                </div>
                )}
            </div>
        </div>
    );
};

PracticeMissionCard.propTypes = {
    image: PropTypes.string.isRequired,
    setLabel: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    correct: PropTypes.number.isRequired,
    incorrect: PropTypes.number.isRequired,
    progressPercent: PropTypes.number.isRequired,
    onReattempt: PropTypes.func,
    onReview: PropTypes.func,
};

export default PracticeMissionCard;
