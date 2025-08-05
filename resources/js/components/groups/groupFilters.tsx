import { Input } from '@/components/ui/input';
import Select2 from '@/components/ui/select2';
import Images from '@/themes';
import DateRangeDropdown from '../ui/date-range-picker';
import { useState, useEffect } from 'react';

export default function GroupFilters({
    inputRef,
    performances,
    onFilterChange,
}: any) {
    const [searchValue, setSearchValue] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [performance, setPerformance] = useState('');

    const [debouncedSearch, setDebouncedSearch] = useState(searchValue);

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            setDebouncedSearch(searchValue.trim());
        }, 300);

        return () => clearTimeout(delayDebounce);
    }, [searchValue]);

    // Unified filter trigger
    useEffect(() => {
        const filters = {
            search_keyword: debouncedSearch,
            start_date: startDate,
            end_date: endDate,
            performance: performance,
        };

        onFilterChange(filters);
    }, [debouncedSearch, startDate, endDate, performance]);

    const performanceOptions = performances?.map((performance: any) => ({
        value: performance,
        label: performance.charAt(0).toUpperCase() + performance.slice(1)
    })) || [];

    return (
        <div className="my-6 flex md:flex-row flex-col w-full items-center justify-between">
            <div className="relative flex h-13 w-2xs md:mb-0 mb-2 items-center justify-end rounded-full border-1 border-black px-5">
                <Input
                    ref={inputRef}
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search by student name..."
                    className="font-teachers h-full border-0 text-base font-medium text-[#767D89] shadow-none"
                />
                {searchValue ? (
                    <button
                        type="button"
                        onClick={() => {
                            setSearchValue('');
                            setStartDate('');
                            setEndDate('');
                            setPerformance('');
                            onFilterChange({
                                search_keyword: '',
                                start_date: '',
                                end_date: '',
                                performance: '',
                            }); // clear all filters
                        }}
                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                    >
                        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                ) : (
                    <div className="pointer-events-none flex items-center pl-3">
                        <img src={Images.Search} alt="Search" className="h-5 w-5 object-contain" />
                    </div>
                )}
            </div>

            <div className="flex gap-4">
                <DateRangeDropdown
                    onChange={({ start, end }) => {
                        setStartDate(start);
                        setEndDate(end);
                    }}
                />
                <Select2
                    placeholder="Performance"
                    value={performanceOptions.find(opt => opt.value === performance) || null}
                    onChange={(selected: any) => {
                        setPerformance(selected?.value || '');
                    }}
                    options={performanceOptions}
                    isClearable
                />
            </div>
        </div>
    );
}
