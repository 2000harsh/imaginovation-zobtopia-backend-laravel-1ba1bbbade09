import { Button } from '../ui/button';
import Select2 from '../ui/select2';
import { useState, useEffect } from 'react';
import DateRangeDropdown from '../ui/date-range-picker';

const ChartHeader = ({ grades, onFilterChange }: any) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [gradeId, setGradeId] = useState<string[]>([]);

    const gradeOptions = grades?.map((grade: any) => ({
        value: grade.id,
        label: grade.grade_name,
    }));

    // 🔄 Send filters to parent whenever they change
    useEffect(() => {
        onFilterChange?.({
            start_date: startDate,
            end_date: endDate,
            grade_id: gradeId,
        });
    }, [startDate, endDate, gradeId]);

    return (
        <div className="my-4 grid md:grid-cols-4 grid-cols-2 gap-2">
            <Select2
                placeholder="Grade"
                isMulti
                isClearable
                options={gradeOptions}
                value={gradeOptions?.filter((opt: any) => gradeId?.includes(opt.value))}
                onChange={(selected) => {
                    const values = selected ? selected.map((item: any) => item.value) : [];
                    setGradeId(values);
                }}
            />
            <DateRangeDropdown
                onChange={({ start, end }) => {
                    setStartDate(start);
                    setEndDate(end);
                }}
            />
            <Button variant="secondary">Print</Button>
            <Button>Download</Button>
        </div>
    );
};

export default ChartHeader;
