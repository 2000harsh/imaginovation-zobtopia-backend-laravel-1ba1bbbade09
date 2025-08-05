import SelectStudent from '@/components/message/selectStudent';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import clsx from 'clsx';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { z } from 'zod';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Send Encouragement', href: '/send-encouragement' },
];

// Zod schema
const schema = z.object({
  selectedPraise: z.union([z.string(), z.number()]).refine(val => val !== '', 'Please select a message'),
  message: z.string().optional(),
  student_ids: z.array(z.number()).min(1, 'Please select at least one student'),
});

export default function SendEncouragement({
  options,
  encouragements,
  success,
  error,
  uid,
}: {
  options?: any;
  encouragements?: Record<string, any[]>;
  success?: any;
  error?: any;
  uid?: any;
}) {
  const page = usePage();
  const prefix = page.url.split('/')[1] || '';
  const { errors } = usePage().props as { errors: Record<string, string> };

  const [selectPraise, setSelectedPraise] = useState<string | number>('');
  const [message, setMessage] = useState('');
  const [student_ids, setSelectedStudentIds] = useState<number[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<any[]>([]);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const [resetStudents, setResetStudents] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationResult = schema.safeParse({
      selectedPraise: selectPraise,
      message,
      student_ids,
    });

    if (!validationResult.success) {
      setClientErrors(validationResult.error.flatten().fieldErrors);
      return;
    }

    setClientErrors({});

    const payload: Record<string, any> = {
      student_ids,
      emoji : 'Encouragement.png'
    };

    if (selectPraise === 0) {
      payload.message = message;
    } else {
      payload.praise_id = selectPraise;
    }

    router.post(
      route(`${prefix}.store-encouragement`), payload,
      {
          onSuccess: () => {
              setSelectedPraise('');
              setMessage('');
              setSelectedStudentIds([]);
              setSelectedStudents([]);
              setResetStudents(true);
          }
      }
    );
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
      <Head title="Send Encouragement" />

      <form onSubmit={handleSubmit} className="bg-white w-full border-4 rounded-3xl p-4">
        <span className="text-[1.375rem] font-medium">Send Encouragement</span>
        <div className="my-4 border-2"></div>

        {/* Dynamic Praise Sections */}
        {Object.entries(encouragements || {}).map(([type, messages]) => (
          <div className="mb-8 mt-6" key={type}>
            <span className='text-[1.25rem] font-medium'>{type}</span>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-4">
              {messages.map((item: any) => (
                <div
                  key={item.id}
                  className={clsx(
                    'flex gap-4 border-2 rounded-lg p-6',
                    selectPraise === item.id
                      ? 'border-[#57AAF0] text-[#1481DC]'
                      : 'border-[#E3E5E8]'
                  )}
                >
                  <input
                    type="radio"
                    name="praise"
                    value={item.id}
                    checked={selectPraise === item.id}
                    onChange={() => setSelectedPraise(item.id)}
                    className="w-5 h-5"
                  />
                  <span className='font-teachers font-medium text-[1rem]'>{item.message}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Custom Message Option */}
        <div className="mb-8 mt-6">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-4">
            <div
              className={clsx(
                'flex gap-4 border-2 rounded-lg p-6',
                selectPraise === 0
                  ? 'border-[#57AAF0] text-[#1481DC]'
                  : 'border-[#E3E5E8]'
              )}
            >
              <input
                type="radio"
                name="praise"
                value={0}
                checked={selectPraise === 0}
                onChange={() => setSelectedPraise(0)}
                className="w-5 h-5"
              />
              <span className='font-teachers font-medium text-[1rem]'>Custom Message</span>
            </div>
          </div>
        </div>

        {/* Textarea for Custom Message */}
        <div className="mt-4">
          <Textarea
            icon={<img src={Images.quotes} />}
            placeholder="Write Your Own Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={selectPraise !== 0}
            className='font-teachers'
          />
          {(clientErrors.message?.[0] || errors.message) && (
            <p className="text-red-500 text-sm mt-2">
              {clientErrors.message?.[0] || errors.message}
            </p>
          )}
        </div>

        {/* Student selection */}
        <div className="mt-6">
          <SelectStudent
            onSelectionChange={(ids, fullList) => {
              setSelectedStudentIds(ids);
              setSelectedStudents(fullList);
            }}
            options={options}
            reset={resetStudents}
            from="send-encouragement"
          />
        </div>

        {/* Student error */}
        {(clientErrors.student_ids?.[0] || errors.student_ids) && (
          <p className="text-red-500 text-sm mt-2">
            {clientErrors.student_ids?.[0] || errors.student_ids}
          </p>
        )}

        <div className="flex justify-end gap-4 my-6">
          <Button variant="secondary" type="button">
            Cancel
          </Button>
          <Button type="submit">Send Message</Button>
        </div>
      </form>
    </AppLayout>
  );
}
