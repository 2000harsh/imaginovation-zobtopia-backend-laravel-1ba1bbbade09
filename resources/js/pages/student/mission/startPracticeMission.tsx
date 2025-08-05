import { useState, JSX, useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';

import AppLayout from '@/layouts/app-layout';
import MissionModal from '@/components/mission-modal';
import Modal from '@/components/modal';
import QuestionProgress from '@/components/startMission/questionProgress';
import QuestionHeader from '@/components/startMission/questionHeader';
import OptionGrid from '@/components/startMission/optionGrid';
import NavigationControls from '@/components/startMission/navigationControls';
import { Button } from '@/components/ui/button';
import Images from '@/themes';

export default function StartMission({ missionDetails, isTimeFinished, currentAttempt }: { missionDetails: any, isTimeFinished?: boolean, currentAttempt: any }) {
    const { url } = usePage();
    const [localMissionDetails, setMissionDetails] = useState(missionDetails);
    const [showTimeFinished, setShowTimeFinished] = useState(false);
    useEffect(() => {
        if (isTimeFinished) {
            setShowTimeFinished(true);
        }
    }, [isTimeFinished]);
    const isStartMissionRoute = url.includes('/attempt/');
    const answeredHistories = localMissionDetails?.group_mission_histories ?? [];
    const statistics = localMissionDetails?.group_mission_statestics[(currentAttempt-1)];
    const correct = statistics?.correct_answers ?? 0;
    const total = statistics?.total_questions ?? 0;
    const missionTime = statistics?.time_spent?.replace('-', '') ?? '00:00:00';
    const accuracy = total > 0 ? Math.round((correct * 100) / total) : 0;

    const questions = localMissionDetails?.group_mission_questions
        ?.filter((item: any) => item.number_attempts == currentAttempt)
        ?.map((item: any) => ({
            id: item?.id,
            question: item?.question,
            img: item?.question_image || Images?.PracticeQuestionColor,
            options: item?.group_mission_question_options
                ?.filter((item: any) => item.number_attempts === currentAttempt)
                ?.map((opt: any) => ({
                    id: opt?.id,
                    text: opt?.option,
                    is_correct: opt?.is_correct,
                })),
            correctOptionId: item?.group_mission_question_options
                ?.filter((item: any) => item.number_attempts === currentAttempt)
                ?.find((opt: any) => opt.is_correct)?.id,
            currentAttempt: currentAttempt ?? 1
        })) ?? [];

    const firstUnansweredIndex = questions?.findIndex(
        (q: any) =>
            !answeredHistories
                ?.some(
                    (h: any) =>
                        h?.group_practice_mission_question_id === q.id &&
                        h?.group_practice_mission_question_option_id !== null
                )
    );

    const initialIndex = firstUnansweredIndex === -1 ? 0 : firstUnansweredIndex;
    const filteredCount = answeredHistories.filter(item => item.number_attempts === currentAttempt).length;

    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [answered, setAnswered] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);
    const [answers, setAnswers] = useState<(string | null)[]>([]);
    const [progressCount, setProgressCount] = useState(filteredCount - 1);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showClose, setShowClose] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);

    const currentQuestion = questions[currentIndex];
    const isLastQuestion = currentIndex === questions?.length - 1;

    const isCorrect = selected === currentQuestion?.correctOptionId?.toString();

    useEffect(() => {
        const currentQuestionId = currentQuestion?.id;

        const answeredEntry = answeredHistories
            ?.filter((item: any) => item.number_attempts === currentAttempt)
            ?.find(
                (entry: any) =>
                    entry?.group_practice_mission_question_id === currentQuestionId &&
                    entry?.group_practice_mission_question_option_id !== null
            );

        if (answeredEntry) {
            const selectedOption = answeredEntry?.group_practice_mission_question_option_id?.toString();

            setAnswered(true);
            setSelected(selectedOption);
            setShowFeedback(true);
            setIsWaiting(false);

            setAnswers((prev) => {
                const updated = [...prev];
                updated[currentIndex] = selectedOption;
                return updated;
            });
        } else {
            setAnswered(false);
            setSelected(null);
            setShowFeedback(false);
            setIsWaiting(false);
        }
    }, [currentIndex]);

    const handleSelect = (option: string) => {
        if (answered) return;
        setSelected(option);
    };

    const handleNext = async () => {
        if (isWaiting && !answered) return;

        const updated = [...answers];
        updated[currentIndex] = selected;

        const currentQuestionNumber = currentIndex + 1;
        const current = localMissionDetails?.group_mission_questions?.find(
            (question: any) => question.id === questions?.[currentIndex].id
        );

        const alreadyAnswered = answeredHistories
            ?.filter((item: any) => item.number_attempts == currentAttempt)
            ?.some(
                (entry: any) =>
                    entry?.group_practice_mission_question_id === current?.id &&
                    entry?.group_practice_mission_question_option_id !== null
            );

        const proceedToNext = () => {
            setShowFeedback(false);
            setIsWaiting(false);

            if (progressCount <= currentIndex) setProgressCount(progressCount + 1);

            if (!isLastQuestion) {
                setCurrentIndex(currentIndex + 1);
            } else {
                setShowConfirm(true);
            }
        };

        setAnswers(updated);
        setShowFeedback(true);
        setIsWaiting(true);
        if (!alreadyAnswered && selected !== null) {
            const response = await axios.post(
                route('student.my-mission.practice.next-question', { mission_id: localMissionDetails?.id }),
                {
                    group_mission_question_id: current?.id,
                    option_id: selected,
                    is_correct: isCorrect,
                    current: currentQuestionNumber,
                    isSubmit: true,
                }
            );

            const result = response.data;
            if (result?.missionDetails) {
                setMissionDetails(result.missionDetails);
            }
            setTimeout(proceedToNext, 2000);
        } else {
            proceedToNext();
        }
    };

    const handleBack = () => {
        if (currentIndex === 0) return;

        const prevIndex = currentIndex - 1;
        setCurrentIndex(prevIndex);
        setSelected(answers[prevIndex] || null);
        setProgressCount(Math.max(progressCount - 1, 0));

        setShowFeedback(true);
        setIsWaiting(true);
    };

    const getFeedbackImage = (): JSX.Element => {
        const answer = answers[currentIndex];
        if (!answer) return <img src={Images?.Thinking} alt="thinking" className="h-18 w-auto" />;

        return answer == currentQuestion?.correctOptionId?.toString() ? (
            <>
                <img src={Images?.Correct} alt="correct" className="h-18 w-auto" />
            </>
        ) : (
            <img src={Images?.Incorrect} alt="incorrect" className="h-18 w-auto" />
        );
    };

    const answer = answers[currentIndex];

    const animate = (isStartMissionRoute && answer == currentQuestion?.correctOptionId?.toString()) ? (
        <img
            src={Images.animation}
            className="absolute w-220 left-1/2 -translate-x-1/2 top-[80%] -translate-y-1/2 z-99"
            alt="Animation"
        />
    ) : null;

    const quizCompleteModal = (
        statistics && (
            <MissionModal
                icon={Images?.MissionCompletionZonk}
                isOpen={showConfirm}
                onClose={() => setShowConfirm(false)}
                title="Mission Completed! 🎉"
                type="warning"
                description="Great job! You’re one step closer to mastering multiplication."
                actions={
                    <div className="flex w-full flex-col">
                        <div className="flex w-full justify-between gap-4">
                            <div className="flex w-full flex-col items-center rounded-[16px] border-4 border-[#fdecda] bg-[#fef3e8] p-4">
                                <span className="text-[24px] font-bold text-[#F17B00]">
                                    {statistics?.reward_points ?? 0}
                                </span>
                                <span className="text-[#F17B00]">Stars Earned</span>
                            </div>
                            <div className="flex w-full flex-col items-center rounded-[16px] border-4 border-[#ddf2e4] bg-[#eaf7ee] p-4">
                                <span className="text-[24px] font-bold text-[#11AB40]">
                                    {missionTime}
                                </span>
                                <span className="text-[#11AB40]">Mission Time</span>
                            </div>
                            <div className="flex w-full flex-col items-center rounded-[16px] border-4 border-[#efdafd] bg-[#f5e8fe] p-4">
                                <span className="text-[24px] font-bold text-[#9500F0]">
                                    {accuracy}%
                                </span>
                                <span className="text-[#9500F0]">Accuracy</span>
                            </div>
                        </div>

                        <div className="mt-6 flex w-full justify-center gap-4">
                            <Button variant="secondary" className="px-8" onClick={() => {
                                window.location.href = route('student.my-mission.practice.review-mission', { mission_id: localMissionDetails?.id });
                            }}>
                                Review Mission
                            </Button>
                            <Button className="px-22" onClick={() => {
                                window.location.href = route('student.my-mission.practice-mission', {
                                    mission_id: localMissionDetails?.group_mission_id
                                });
                            }}>
                                Close
                            </Button>
                        </div>
                    </div>
                }
            />
        )
    );

    const confirmCloseModal = (
        <Modal
            icon={Images?.Warningg}
            isOpen={showClose}
            onClose={() => setShowClose(false)}
            title="Are you sure you want to exit the mission?"
            description="Your progress won’t be saved and you will have to restart."
            type="warning"
            actions={
                <>
                    <Button
                        variant="secondary"
                        className="px-16"
                        onClick={() => {
                            window.location.href = route('student.my-mission.practice-mission', {
                                mission_id: localMissionDetails?.group_mission_id
                            });
                        }}
                    >
                        Yes
                    </Button>
                    <Button className="px-16" onClick={() => setShowClose(false)}>
                        No
                    </Button>
                </>
            }
        />
    );
    console.log(questions)
    return (
        <AppLayout>
            <Head title="Start Mission" />
            {statistics && quizCompleteModal}
            {confirmCloseModal}
            <div className="relative rounded-[12px] border bg-white shadow mx-6 z-1 max-w-[80rem] mx-auto">
                <div>
                    {animate}
                </div>
                <QuestionProgress
                    total={questions?.length}
                    current={currentIndex}
                    progressed={progressCount}
                />
                <QuestionHeader
                    isWaiting={isWaiting}
                    index={currentIndex}
                    question={currentQuestion?.question}
                    onExit={() => setShowClose(true)}
                />
                <div className="my-6 flex justify-center items-center z-0">
                    <img src={currentQuestion?.img} alt="" className='object-contain' />
                </div>
                <OptionGrid
                    options={currentQuestion?.options}
                    selected={selected}
                    onSelect={handleSelect}
                    showFeedback={showFeedback}
                    correctOptionId={currentQuestion?.correctOptionId}
                    isWaiting={isWaiting}
                />
                <NavigationControls
                    isWaiting={isWaiting}
                    current={currentIndex}
                    total={questions?.length}
                    selected={selected}
                    onBack={handleBack}
                    onNext={handleNext}
                    feedback={getFeedbackImage()}
                />
            </div>
        </AppLayout>
    );
}
