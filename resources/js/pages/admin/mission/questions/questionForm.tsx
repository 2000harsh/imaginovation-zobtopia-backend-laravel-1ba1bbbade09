import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Select2 from "@/components/ui/select2";
import ImageUploader2 from "@/components/ui/imageUploader2";
import InputError from "@/components/input-error";
import TinyColorEditor from '@/components/TinyColorEditor';

export type QuestionData = {
    id: number;
    question_id?: number | null;
    image?: File | null;
    question: string;
    correctOption: string;
    options: string[];
    is_practice?: boolean | null;
};
interface Props {
    question: QuestionData;
    index: number;
    onChange: (index: number, updated: QuestionData) => void;
    onFileChange: (index: number, file: File) => void;
    questionOptions: { value: string; label: string }[];
    errors?: Record<string, string>;
}

const QuestionFormSection = ({
    question,
    index,
    onChange,
    onFileChange,
    questionOptions,
    errors = {},
}: Props) => {
    return (
        <>
            <ImageUploader2
                className="mb-6 w-[260px]"
                onFileChange={(file) => onFileChange(index, file)}
                initialImage={typeof question.image === 'string' ? question.image : null}
            />
            <InputError message={errors[`image_${index}`]} />

            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                    <Label className="pl-2" htmlFor={`question_${index}`}>Enter Question</Label>
                    <TinyColorEditor
                        value={question.question}
                        onChange={(val) => onChange(index, { ...question, question: val })}
                    />
                    <InputError message={errors[`question_${index}`]} />
                </div>
                <div>
                    <Label className="pl-2" htmlFor={`correctOption_${index}`}>Correct Option</Label>
                    <Select2
                        placeholder="Select Option"
                        value={questionOptions.find(opt => opt.value === question.correctOption) || null}
                        onChange={(selected) =>
                            onChange(index, { ...question, correctOption: selected?.value || "" })
                        }
                        options={questionOptions}
                        isClearable
                        className="bg-transparent"
                    />
                    <InputError message={errors[`correctOption_${index}`]} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {question.options.map((option, i) => (
                    <div key={i}>
                        <Label className="pl-2" htmlFor={`option_${index}_${i}`}>Option {i + 1}</Label>
                        <Input
                            id={`option_${index}_${i}`}
                            type="text"
                            value={option}
                            onChange={(e) => {
                                const newOptions = [...question.options];
                                newOptions[i] = e.target.value;
                                onChange(index, { ...question, options: newOptions });
                            }}
                            placeholder={`Option ${i + 1}`}
                            autoComplete="off"
                            className="h-14 rounded-4xl border border-[#9197A1] px-5 text-base font-medium text-[#767D89]"
                        />
                    </div>
                ))}
                <div className="col-span-full">
                    <InputError message={errors[`options_${index}`]} />
                </div>
            </div>
        </>
    );
};

export default QuestionFormSection;
