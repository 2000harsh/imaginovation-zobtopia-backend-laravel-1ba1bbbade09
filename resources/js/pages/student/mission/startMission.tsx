import { useState, JSX, useEffect, useRef } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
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
import { type BreadcrumbItem } from '@/types';

export default function StartMission({ missionDetails, isTimeFinished }: { missionDetails: any, isTimeFinished?: boolean }) {
    const { url } = usePage();

    const [localMissionDetails, setMissionDetails] = useState(missionDetails);
    const isStartMissionRoute = url.includes('/start/');
    const statistics = localMissionDetails?.group_mission_statestics[0];

    const [showTimeFinished, setShowTimeFinished] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const hasShownModalRef = useRef(false);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(localMissionDetails?.due_date);
    dueDate.setHours(0, 0, 0, 0);

    const isPastDueDate = dueDate.getTime() < today.getTime();
    const isCompleted = statistics != null;

    useEffect(() => {
        if (
            isStartMissionRoute &&
            isCompleted &&
            isPastDueDate &&
            !hasShownModalRef.current
        ) {
            router.visit(route('student.my-mission.index'));
        }
    }, [isCompleted, isPastDueDate]);

    useEffect(() => {
        if (
            isStartMissionRoute &&
            isCompleted &&
            !hasShownModalRef.current
        ) {
            hasShownModalRef.current = true;
            setShowConfirm(true);
        }
    }, []);

    const breadcrumbs: BreadcrumbItem[] = [{ title: 'Start Mission', href: route('student.my-mission.start-mission', localMissionDetails.id) }];
    const answeredHistories = localMissionDetails?.group_mission_histories ?? [];
    const correct = statistics?.correct_answers ?? 0;
    const total = statistics?.total_questions ?? 0;
    const missionTime = statistics?.time_spent?.replace('-', '') ?? '00:00:00';
    const accuracy = total > 0 ? Math.round((correct * 100) / total) : 0;

    const questions = localMissionDetails?.group_mission_questions?.map((item: any) => ({
        id: item?.id,
        question: item?.question,
        img: item?.question_image || Images?.PracticeQuestionColor,
        options: item?.group_mission_question_options?.map((opt: any) => ({
            id: opt?.id,
            text: opt?.option,
            is_correct: opt?.is_correct,
        })),
        correctOptionId: item?.group_mission_question_options?.find((opt: any) => opt.is_correct)?.id,
    })) ?? [];

    const firstUnansweredIndex = questions?.findIndex(
        (q: any) =>
            !answeredHistories?.some(
                (h: any) =>
                    h?.group_mission_question_id === q.id &&
                    h?.group_mission_question_option_id !== null
            )
    );

    console.log('answeredHistories?.length ', answeredHistories?.length)
    const initialIndex = firstUnansweredIndex === -1 ? 0 : firstUnansweredIndex;
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [answered, setAnswered] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);
    const [answers, setAnswers] = useState<(string | null)[]>([]);
    const [progressCount, setProgressCount] = useState(answeredHistories?.length - 1);
    const [showClose, setShowClose] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);

    const currentQuestion = questions[currentIndex];
    const isLastQuestion = currentIndex === questions?.length - 1;

    const isCorrect = selected === currentQuestion?.correctOptionId?.toString();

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

    const handleNext = async () => {
        if (isWaiting && !answered) return;

        const updated = [...answers];
        updated[currentIndex] = selected;

        const currentQuestionNumber = currentIndex + 1;
        const current = localMissionDetails?.group_mission_questions?.[currentIndex];
        console.log('current',current )

        const alreadyAnswered = answeredHistories?.some(
            (entry: any) =>
                entry?.group_mission_question_id === current?.id &&
                entry?.group_mission_question_option_id !== null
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
                route('student.my-mission.next-question', { mission_id: localMissionDetails?.id }),
                {
                    group_mission_question_id: current?.id,
                    option_id: selected,
                    is_correct: isCorrect,
                    current: currentQuestionNumber,
                }
            );

            const result = response.data;
            if (result?.missionDetails) {
                setMissionDetails(result.missionDetails);
                if(result?.missionDetails?.group_mission_statestics[0] !== null){
                    setShowConfirm(true);
                }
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
        const isSelected = !answer;
        if (!answer) return <img src={Images?.Thinking} alt="thinking" className="h-18 w-auto" />;
        if (isSelected) return <img src={Images?.selected} alt="selected" className="h-18 w-auto" />;

        return answer == currentQuestion?.correctOptionId?.toString() ?  (
                <img src={Images?.Correct} alt="correct" className="h-18 w-auto" />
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
        statistics && showConfirm && (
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
                                window.location.href = route('student.my-mission.review-mission', { mission_id: localMissionDetails?.id });
                            }}>
                                Review Mission
                            </Button>
                            <Button className="px-22" onClick={() => {
                                window.location.href = route('student.my-mission.index');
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
                            window.location.href = route('student.my-mission.index');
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

    const timeFinishedModal = (
        <Modal
            icon={Images?.Warningg}
            isOpen={showTimeFinished}
            onClose={() => setShowTimeFinished(false)}
            title="Your allowed mission time has expired."
            description="Further access is restricted. Please check with your instructor for next steps."
            type="warning"
            actions={
                <>
                    <Button
                        variant="secondary"
                        className="px-16"
                        onClick={() => {
                            window.location.href = route('student.my-mission.index');
                        }}
                    >
                        Ok
                    </Button>
                </>
            }
        />
    );    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Start Mission" />
            {statistics && quizCompleteModal}
            {confirmCloseModal}
            {timeFinishedModal}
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
