import { useState, JSX, useEffect, useRef } from 'react';
import { Head, usePage, router } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import MissionModal from '@/components/mission-modal';
import QuestionProgress from '@/components/startMission/questionProgress';
import QuestionHeader from '@/components/startMission/questionHeader';
import OptionGrid from '@/components/startMission/optionGrid';
import NavigationControls from '@/components/startMission/navigationControls';
import { Button } from '@/components/ui/button';
import Images from '@/themes';
import InterventionMissionDetails from '@/components/startMission/interventionMissionDetails';

export default function StartMission({ mission, statistic }: any) {
    const { url } = usePage();
    const [localMissionDetails] = useState(mission);
    const isStartMissionRoute = url.includes('/start/');

    const [showConfirm, setShowConfirm] = useState(false);
    const hasShownModalRef = useRef(false);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(localMissionDetails?.due_date);
    dueDate.setHours(0, 0, 0, 0);

    const isPastDueDate = dueDate.getTime() < today.getTime();
    const isCompleted = statistic != null;

    useEffect(() => {
        if (
            isStartMissionRoute &&
            isCompleted &&
            isPastDueDate &&
            !hasShownModalRef.current
        ) {
            window.location.href = route('student.my-mission.index');
        }
    }, [isCompleted, isPastDueDate]);

    const answeredHistories = localMissionDetails ?? [];
    const correct = statistic?.correct_answers ?? 0;
    const total = statistic?.total_questions ?? 0;
    const missionTime = statistic?.time_spent?.replace('-', '') ?? '00:00:00';
    const accuracy = total > 0 ? Math.round((correct * 100) / total) : 0;

    const questions = localMissionDetails?.map((item: any) => ({
        id: item?.group_mission_questions?.id,
        question: item?.group_mission_questions?.question,
        img: item?.group_mission_questions?.question_image || Images?.PracticeQuestionColor,
        options: item?.group_mission_questions?.group_mission_question_options?.map((opt: any) => ({
            id: opt?.id,
            text: opt?.option,
            is_correct: opt?.is_correct,
        })),
        correctOptionId: item?.group_mission_questions?.group_mission_question_options?.find((opt: any) => opt.is_correct)?.id,
    })) ?? [];

    const firstUnansweredIndex = questions?.findIndex(
        (q: any) =>
            !answeredHistories?.some(
                (h: any) =>
                    h?.group_mission_question_id === q.id &&
                    h?.group_mission_question_option_id !== null
            )
    );

    const initialIndex = firstUnansweredIndex === -1 ? 0 : firstUnansweredIndex;
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [answered, setAnswered] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);
    const [answers, setAnswers] = useState<(string | null)[]>([]);
    const [progressCount, setProgressCount] = useState(answeredHistories?.length - 1);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);

    const currentQuestion = questions[currentIndex];
    const isLastQuestion = currentIndex === questions?.length - 1;

    useEffect(() => {
        const currentQuestionId = currentQuestion?.id;
        const answeredEntry = answeredHistories?.find(
            (entry: any) =>
                entry?.group_mission_question_id === currentQuestionId &&
                entry?.group_mission_question_option_id !== null
        );

        if (answeredEntry) {
            const selectedOption = answeredEntry?.group_mission_question_option_id?.toString();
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

    const handleNext = () => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentIndex] = selected;
        setAnswers(updatedAnswers);

        setAnswered(true);
        setShowFeedback(true);

        if (progressCount <= currentIndex) setProgressCount(progressCount + 1);

        if (!isLastQuestion) {
            setCurrentIndex(currentIndex + 1);
        } else {
            window.location.href = route('teacher.class-progress.index', { student_id: localMissionDetails[0]?.student_id, group_id: localMissionDetails[0]?.group_mission?.group_id, })
        }
    };

    const handleBack = () => {
        if (currentIndex === 0) return;

        const prevIndex = currentIndex - 1;
        setCurrentIndex(prevIndex);
        setSelected(answers[prevIndex] || null);
        setAnswered(!!answers[prevIndex]);
        setShowFeedback(!!answers[prevIndex]);
        setIsWaiting(!!answers[prevIndex]);
    };

    const getFeedbackImage = (): JSX.Element => {
        const answer = answers[currentIndex];
        if (!answer) return <img src={Images?.Thinking} alt="thinking" className="h-18 w-auto" />;

        return answer == currentQuestion?.correctOptionId?.toString() ? (
            <img src={Images?.Correct} alt="correct" className="h-18 w-auto" />
        ) : (
            <img src={Images?.Incorrect} alt="incorrect" className="h-18 w-auto" />
        );
    };

    const quizCompleteModal = (
        statistic && showConfirm && (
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
                                    {statistic?.reward_points ?? 0}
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
                            <Button className="px-22" onClick={() => {
                                window.location.href = route('teacher.class-progress.index', { student_id: localMissionDetails[0]?.student_id, group_id: localMissionDetails[0]?.group_mission?.group_id, })
                            }}>
                                Close
                            </Button>
                        </div>
                    </div>
                }
            />
        )
    );
    return (
        <AppLayout>
            <Head title="Start Mission" />
            {statistic && quizCompleteModal}
            <div className="relative rounded-[12px] border bg-white shadow mx-6 z-1 max-w-[80rem] mx-auto">
                <QuestionProgress
                    total={questions?.length}
                    current={currentIndex}
                    progressed={progressCount}
                />
                <InterventionMissionDetails statistic={statistic} />
                <QuestionHeader
                    isWaiting={false}
                    index={currentIndex}
                    question={currentQuestion?.question}
                    onExit={() => {
                        window.location.href = route('teacher.class-progress.index', { student_id: localMissionDetails[0]?.student_id, group_id: localMissionDetails[0]?.group_mission?.group_id, });
                    }}
                />
                <div className="my-6 flex justify-center items-center z-0">
                    <img
                        src={currentQuestion?.img}
                        className='object-contain'
                        alt="currentQuestion image" />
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
