import { Button } from '@/components/ui/button';
import { ReactNode } from 'react';

type Value = 'pending' | 'completed';

interface TabGroupProps {
    value: Value;
    onChange: (val: Value) => void;
    className?: string;
    children?: ReactNode;
}

export default function TabGroup({ value, onChange, className = '', children }: TabGroupProps) {
    return (
        <div
            className={`mb-6 inline-flex items-center justify-between gap-3 rounded-3xl border-4 bg-white p-2 ${className}`}
        >
            <Button
                variant={value === 'pending' ? 'student' : 'secondary'}
                onClick={() => onChange('pending')}
            >
                Pending
            </Button>

            <Button
                variant={value === 'completed' ? 'studentSecondary' : 'secondary'}
                onClick={() => onChange('completed')}
            >
                Completed
            </Button>

            {children}
        </div>
    );
}
