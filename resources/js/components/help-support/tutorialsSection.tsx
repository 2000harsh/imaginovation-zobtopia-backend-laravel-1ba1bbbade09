import Images from '@/themes';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';

type Tutorial = {
    id: number;
    heading: string;
    tutorial_url_full: string;
    details: string;
};

export default function TutorialsSection() {
    const [tutorials, setTutorials] = useState<Tutorial[]>([]);
    const [activePlayer, setActivePlayer] = useState<number | null>(null);

    const { url } = usePage();
    const prefix = url.split('/')[1];

    const fetchTutorials = async () => {
        try {
            const response = await axios.get(route(prefix + '.help-support.tutorials'));
            console.log('response:', response);
            setTutorials(response.data.tutorials);
        } catch (error) {
            console.error("Failed to fetch tutorials", error);
            setTutorials([]);
        }
    };

    useEffect(() => {
        fetchTutorials();
    }, []);

    return (
        <div className="grid lg:grid-cols-3 grid-cols-1 gap-4">
            {tutorials.length === 0 ? (
            <div className="col-span-3 text-center text-gray-500 py-12">
                No tutorials available at the moment.
            </div>
            ) : (
            tutorials.map((tutorial) => (
                <div key={tutorial.id} className="rounded-[16px] border border-gray-300 bg-white shadow-sm">
                    <div className="relative h-[180px] w-full overflow-hidden rounded-t-[14px] bg-black">
                        <video
                            src={tutorial.tutorial_url_full}
                            className="h-full w-full object-cover rounded-t-[14px]"
                            muted
                            preload="metadata"
                            controls={activePlayer === tutorial.id}
                            autoPlay={activePlayer === tutorial.id}
                            onClick={() => {
                                if (activePlayer !== tutorial.id) {
                                    setActivePlayer(tutorial.id);
                                }
                            }}
                            style={{
                                pointerEvents: activePlayer === tutorial.id ? 'auto' : 'none',
                            }}
                        />
                        {activePlayer !== tutorial.id && (
                            <button
                                onClick={() => setActivePlayer(tutorial.id)}
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
                            >
                                <img src={Images.PlayButton} alt="Play" className="w-10 h-10" />
                            </button>
                        )}
                    </div>
                    <div className="my-2 flex flex-col px-4 py-2">
                        <span className="text-center text-lg font-semibold text-[#F17B00]">{tutorial.heading}</span>
                        <span className="text-center text-sm text-gray-700">{tutorial.details}</span>
                    </div>
                </div>
            )))}
        </div>
    );
}
