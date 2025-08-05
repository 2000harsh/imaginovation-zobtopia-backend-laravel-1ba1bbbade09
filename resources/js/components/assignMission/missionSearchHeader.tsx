import { Input } from '@/components/ui/input';
import Images from '@/themes';
import { useRef, useState } from 'react';

export default function MissionSearchHeader({ value, setValue, data, searchRecord }: any) {
    const [lastSearched, setLastSearched] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSearch = () => {
        const trimmed = value.trim();

        if (trimmed === '' || trimmed.length >= 1) {
            if (trimmed !== lastSearched) {
                setLastSearched(trimmed);
                searchRecord({
                    ...data,
                    search_keyword: trimmed,
                });

                setTimeout(() => {
                    inputRef.current?.focus();
                }, 50);
            }
        }
    };

    return (
        <div className="relative flex h-13 flex-1 items-center justify-end rounded-full border-1 border-[#9197A1] bg-white px-5">
            <Input
                ref={inputRef}
                value={value}
                onChange={(e) => {
                    const newValue = e.target.value;
                    setValue(newValue);
                    if (newValue.trim() === '') {
                        setLastSearched(newValue);
                        searchRecord({ ...data, search_keyword: newValue });
                    }
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                onBlur={handleSearch}
                placeholder="Search for multiplication, division, fractions, etc..."
                className="font-teachers h-full border-0 bg-white text-base font-medium text-text shadow-none focus:shadow-none focus:ring-0 focus-visible:shadow-none focus-visible:ring-0 px-0"
            />

            {value ? (
                <button
                    type="button"
                    /* onClick={() => {
                        setValue('');
                        setLastSearched('');
                        searchRecord({ ...data, search_keyword: '' });
                        setTimeout(() => {
                            inputRef.current?.focus();
                        }, 50);
                    }} */
                    onClick={() => {                        
                        setLastSearched('');
                        setValue('');
                        searchRecord({ search_keyword: '' });
                    }}
                    className="absolute inset-y-0 right-0 flex items-center pr-3"
                >
                    <svg
                        className="h-4 w-4 text-gray-400 hover:text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            ) : (
                <div className="pointer-events-none flex items-center pl-3">
                    <img src={Images.SearchBlue} alt="Search" className="h-5 w-5 object-contain" />
                </div>
            )}
        </div>
    );
}
