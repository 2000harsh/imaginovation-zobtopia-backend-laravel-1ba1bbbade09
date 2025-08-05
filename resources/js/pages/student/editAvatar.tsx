import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import clsx from 'clsx';
import { useState, FormEventHandler } from 'react';
import { usePage, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Edit Avatar', href: '/editavatar' }];

const vendingMachine = [
    {
        id: 1,
        image: Images.ZobtoBody,
        names: ['Body'],
        subImages: [
            [
                Images.AvatarBodyColorWHITE,
                Images.AvatarBodyColorRED,
                Images.AvatarBodyColorYELLOW,
                Images.AvatarBodyColorBLUE,
                Images.AvatarBodyColorORANGE,
                Images.AvatarBodyColorGREEN,
                Images.AvatarBodyColorPURPAL,
            ],
        ],
        color: ['#F6484F', '#FFD352', '#3699EA', '#FF9202', '#32BE80', '#C47BF8'],
    },
    {
        id: 2,
        image: Images.zobtoHair,
        names: ['Hair'],
        subImages: [
            [
                Images.AvatarHair01WHITE,
                Images.AvatarHair01RED,
                Images.AvatarHair01YELLOW,
                Images.AvatarHair01BLUE,
                Images.AvatarHair01ORANGE,
                Images.AvatarHair01GREEN,
                Images.AvatarHair01PURPAL,
            ],
            [
                Images.AvatarHair02WHITE,
                Images.AvatarHair02RED,
                Images.AvatarHair02YELLOW,
                Images.AvatarHair02BLUE,
                Images.AvatarHair02ORANGE,
                Images.AvatarHair02GREEN,
                Images.AvatarHair02PURPAL,
            ],
            [
                Images.AvatarHair03WHITE,
                Images.AvatarHair03RED,
                Images.AvatarHair03YELLOW,
                Images.AvatarHair03BLUE,
                Images.AvatarHair03ORANGE,
                Images.AvatarHair03GREEN,
                Images.AvatarHair03PURPAL,
            ],
            [
                Images.AvatarHair04WHITE,
                Images.AvatarHair04RED,
                Images.AvatarHair04YELLOW,
                Images.AvatarHair04BLUE,
                Images.AvatarHair04ORANGE,
                Images.AvatarHair04GREEN,
                Images.AvatarHair04PURPAL,
            ],
        ],
        color: ['#F6484F', '#FFD352', '#3699EA', '#FF9202', '#32BE80', '#C47BF8'],
    },
    {
        id: 3,
        image: Images.zobtoEar,
        names: ['Ear'],
        subImages: [
            [
                Images.AvatarEar01WHITE,
                Images.AvatarEar01RED,
                Images.AvatarEar01YELLOW,
                Images.AvatarEar01BLUE,
                Images.AvatarEar01ORANGE,
                Images.AvatarEar01GREEN,
                Images.AvatarEar01PURPAL,
            ],
            [
                Images.AvatarEar02WHITE,
                Images.AvatarEar02RED,
                Images.AvatarEar02YELLOW,
                Images.AvatarEar02BLUE,
                Images.AvatarEar02ORANGE,
                Images.AvatarEar02GREEN,
                Images.AvatarEar02PURPAL,
            ],
            [
                Images.AvatarEar03WHITE,
                Images.AvatarEar03RED,
                Images.AvatarEar03YELLOW,
                Images.AvatarEar03BLUE,
                Images.AvatarEar03ORANGE,
                Images.AvatarEar03GREEN,
                Images.AvatarEar03PURPAL,
            ],
            [
                Images.AvatarEar04WHITE,
                Images.AvatarEar04RED,
                Images.AvatarEar04YELLOW,
                Images.AvatarEar04BLUE,
                Images.AvatarEar04ORANGE,
                Images.AvatarEar04GREEN,
                Images.AvatarEar04PURPAL,
            ],
        ],
        color: ['#F6484F', '#FFD352', '#3699EA', '#FF9202', '#32BE80', '#C47BF8'],
    },
    {
        id: 4,
        image: Images.zobtoCloth,
        names: ['Jacket'],
        subImages: [
            [
                Images.AvatarJacketWHITE,
                Images.AvatarJacketRED,
                Images.AvatarJacketYELLOW,
                Images.AvatarJacketBLUE,
                Images.AvatarJacketORANGE,
                Images.AvatarJacketGREEN,
                Images.AvatarJacketPURPAL,
            ],
        ],
        color: ['#F6484F', '#FFD352', '#3699EA', '#FF9202', '#32BE80', '#C47BF8'],
    },
    {
        id: 5,
        image: Images.zobtoSpecs,
        names: ['Specs'],
        subImages: [
            Images.AvatarSunglasses01WHITE,
            Images.AvatarSunglasses01,
            Images.AvatarSunglasses02WHITE,
            Images.AvatarSunglasses02,
            Images.AvatarSunglasses03WHITE,
            Images.AvatarSunglasses03,
            Images.AvatarSunglasses04WHITE,
            Images.AvatarSunglasses04,
            Images.AvatarSunglasses05WHITE,
            Images.AvatarSunglasses05,
            Images.AvatarSunglasses06WHITE,
            Images.AvatarSunglasses06,
        ],
    },
    {
        id: 6,
        image: Images.zobtoShoes,
        names: ['Shoes'],
        subImages: [
            [
                Images.AvatarShoesWHITE,
                Images.AvatarShoesRED,
                Images.AvatarShoesYELLOW,
                Images.AvatarShoesBLUE,
                Images.AvatarShoesORANGE,
                Images.AvatarShoesGREEN,
                Images.AvatarShoesPURPAL,
            ],
        ],
        color: ['#F6484F', '#FFD352', '#3699EA', '#FF9202', '#32BE80', '#C47BF8'],
    },
];

const defaultSelections: Record<number, { subImageIndex: number; colorIndex?: number }> = {
    1: { subImageIndex: 0, colorIndex: -1 }, // Body - part 0 fix and color only
    2: { subImageIndex: 0, colorIndex: -1 }, // Hair - part and color
    3: { subImageIndex: 0, colorIndex: -1 }, // Ear - part and color
    4: { subImageIndex: 0, colorIndex: -1 }, // Jacket - part 0 fix andcolor only
    5: { subImageIndex: 0 },                // Specs - part only
    6: { subImageIndex: 0, colorIndex: -1 }, // Shoes - part 0 fix and color only
};

export default function EditAvatar({    
    success,
    error,
    uid,
    avatarSelections,

}: {
    success: any;
    error: any;
    uid: any;
    avatarSelections: any;
}) {    
    const [isSubmitting, setIsSubmitting] = useState(false);

    const partKeyToId: Record<string, number> = {
        body: 1,
        hair: 2,
        ear: 3,
        jacket: 4,
        sunglasses: 5,
        shoes: 6,
    };

    const idToPartKey = Object.fromEntries(
        Object.entries(partKeyToId).map(([k, v]) => [v, k])
    );
    //console.log('avatarSelections:',avatarSelections);
    const parsedSelections = typeof avatarSelections === 'string'
                ? JSON.parse(avatarSelections)
                : avatarSelections;
    //console.log('parsedSelections:',parsedSelections);

    const [selectedParts, setSelectedParts] = useState(() => {
        if (avatarSelections) {
            // Use saved selections
            return vendingMachine.reduce((acc, part) => {
                const partKey = idToPartKey[Number(part.id)]; 
                const saved = parsedSelections?.[partKey];
                //console.log('saved:',saved);
                const subImageIndex = saved?.part !== undefined ? Number(saved.part) : 0;
                const colorIndex =
                    saved?.color !== undefined && saved?.color !== null
                    ? Number(saved.color)
                    : part.color
                        ? 0
                        : -1;

                acc[part.id] = { subImageIndex, colorIndex };
                return acc;
            }, {} as Record<number, { subImageIndex: number; colorIndex: number }>);
        } else {
            // Use default selections
            return vendingMachine.reduce((acc, part) => {
                const defaults = defaultSelections[part.id] || { subImageIndex: 0, colorIndex: -1 };

                acc[part.id] = {
                    subImageIndex: defaults.subImageIndex,
                    colorIndex: part.color ? (defaults.colorIndex ?? 0) : -1,
                };

                return acc;
            }, {} as Record<number, { subImageIndex: number; colorIndex: number }>);
        }
    });
    
    const [selectedParent, setSelectedParent] = useState(vendingMachine[0]);
    /* const [selectedParts, setSelectedParts] = useState(() =>
        vendingMachine.reduce((acc, part) => {
            const defaults = defaultSelections[part.id] || { subImageIndex: 0, colorIndex: -1 };
            acc[part.id] = {
                subImageIndex: defaults.subImageIndex,
                colorIndex: part.color ? (defaults.colorIndex ?? 0) : -1,
            };
            return acc;
        }, {} as Record<number, { subImageIndex: number; colorIndex: number }>),
    ); */

    const handleSubImageClick = (partId: number, index: number) => {
        setSelectedParts((prev) => ({
            ...prev,
            [partId]: { ...prev[partId], subImageIndex: index },
        }));
    };

    const handleColorClick = (partId: number, index: number) => {
        setSelectedParts((prev) => ({
            ...prev,
            [partId]: { ...prev[partId], colorIndex: index },
        }));
    };

    const getImageByColorIndex = (images: string[], colorIndex: number) => images[colorIndex === -1 ? 0 : colorIndex + 1];

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        router.post(route('student.profile.save.avatar'), formData, {
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    const page = usePage();
    const { auth } = page.props as any;
    const currentUser = auth.student;

    return (
        <AppLayout breadcrumbs={breadcrumbs} success={success} error={error} uid={uid}>
            <Head title="Edit Avatar" />
            <div className="mb-6 flex justify-center rounded-3xl border border-4 bg-white p-4">
                <img src={Images.editAvatar} />
            </div>

            <form method="POST" onSubmit={submit}>
                <div className="flex-row lg:flex flex-col w-full justify-between gap-6">
                    <div className="relative flex lg:w-[40%] w-full flex-col items-center justify-center rounded-3xl border-4 bg-white">
                        <img src={Images.AvatarBackground} className="absolute top-0 left-0 h-full w-full rounded-3xl object-cover p-4" />
                        <div className="relative h-[350px] w-[350px]">                            
                            <img src={Images.AvatarBodyBLUE} className="absolute top-0 left-0 h-full w-full object-contain" />                            
                            {vendingMachine.map((part) => {
                                const { subImageIndex, colorIndex } = selectedParts[part.id];
                                const subImages = part.subImages;
                                const currentSubImage = subImages?.[subImageIndex];

                                const imgSrc = Array.isArray(currentSubImage) ? getImageByColorIndex(currentSubImage, colorIndex) : currentSubImage;

                                return (
                                    <img key={part.id} src={imgSrc} alt={part.names[0]} className="absolute top-0 left-0 h-full w-full object-contain" />
                                );
                            })}
                        </div>
                    </div>

                    <div className="relative lg:w-[60%] w-full lg:mt-0 mt-4 rounded-3xl border-4 bg-white">
                        <div className="relative z-1 flex flex-1 flex-col lg:px-8 lg:py-8 md:px-4 md:py-4 px-2 py-4">
                            <div className="flex justify-around">
                                <div className="flex w-[55%] flex-col gap-4">
                                    {selectedParent.subImages.length > 1 && (
                                        <div>
                                            <div className="font-medium text-[1.25rem]">{selectedParent.names[0]}</div>
                                            <div className="mt-2 w-[100%] grid xl:grid-cols-3 grid-cols-1 gap-2 rounded-xl border border-black p-4">
                                                {selectedParent.subImages.map((subImage: any, index: number) => {
                                                    const isNested = Array.isArray(subImage);
                                                    const previewImage = isNested
                                                        ? getImageByColorIndex(subImage, selectedParts[selectedParent.id].colorIndex)
                                                        : subImage;

                                                    return (
                                                        <div
                                                            key={index}
                                                            className="relative flex h-[74px] w-[74px] cursor-pointer items-center justify-center overflow-hidden"
                                                            onClick={() => handleSubImageClick(selectedParent.id, index)}
                                                        >
                                                            <img src={Images.PartFrame} className="absolute top-0 left-0 h-full w-full object-contain" />
                                                            <div className="absolute top-[5px] right-[8px] bottom-[5px] left-[8px]">
                                                                <img
                                                                    src={previewImage}
                                                                    alt={`Sub ${index}`}
                                                                    className={`h-full w-full object-contain ${
                                                                        selectedParts[selectedParent.id].subImageIndex === index
                                                                            ? 'bg-[#6be090]'
                                                                            : 'bg-white'
                                                                    }`}
                                                                />
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {selectedParent.color && selectedParent.color.length > 0 && (
                                        <div>
                                            <div className="mb-2 font-medium text-[1.25rem]">Color</div>
                                            <div className="grid xl:grid-cols-6 md:grid-cols-3 grid-cols-2 gap-4 rounded-xl border p-2">
                                                {selectedParent.color.map((color, index) => (
                                                    <div
                                                        key={index}
                                                        onClick={() => handleColorClick(selectedParent.id, index)}
                                                        className="cursor-pointer"
                                                    >
                                                        <div
                                                            className={clsx(
                                                                'flex h-10 w-8 transform rounded-[20px]',
                                                                index % 2 === 0 ? 'rotate-[150deg]' : 'rotate-[40deg]',
                                                                selectedParts[selectedParent.id]?.colorIndex === index
                                                                    ? 'inset-ring-2 inset-ring-[#00000066]'
                                                                    : '',
                                                            )}
                                                            style={{ backgroundColor: color }}
                                                        ></div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {/* Vending Machine */}
                                <div className="relative mb-6">
                                    <div className='relative'>
                                        <img src={Images.VendingMachine} className='lg:w-full w-130' />
                                        {(() => {
                                            const getFilename = (url: string | undefined) => {
                                                if (!url) return '';
                                                const withoutQuery = url.split('?')[0]; // remove ?t=...
                                                return withoutQuery.split('/').pop() || '';
                                            };

                                            const partKeys = {
                                                1: 'body',
                                                2: 'hair',
                                                3: 'ear',
                                                4: 'jacket',
                                                5: 'sunglasses',
                                                6: 'shoes',
                                            };

                                            return vendingMachine.map((part) => {
                                                const { subImageIndex, colorIndex } = selectedParts[part.id];
                                                const subImageGroup = part.subImages?.[subImageIndex];
                                                const selectedImage = Array.isArray(subImageGroup)
                                                ? subImageGroup[colorIndex === -1 ? 0 : colorIndex + 1]
                                                : subImageGroup;
                                                
                                                const name = partKeys[part.id as keyof typeof partKeys];
                                                const filename = getFilename(selectedImage);

                                                return <input key={name} type="hidden" name={name} value={filename} />;
                                            });
                                        })()}
                                        <input key="student_id" type="hidden" name="student_id" value={currentUser.id} />
                                        <div className="absolute xl:right-12 xl:bottom-6 lg:bottom-3 lg:right-6 md:right-10 md:bottom-6 right-9 bottom-5">
                                            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save'}</Button>
                                        </div>
                                    </div>
                                    <div className="absolute xl:top-22 xl:right-6 lg:top-16 lg:right-4 md:top-22 md:right-6 top-20 right-5 mb-6 grid grid-cols-2 gap-1">
                                        {vendingMachine.map((item) => (
                                            <div key={item.id} className="relative cursor-pointer" onClick={() => setSelectedParent(item)}>
                                                <img src={item.image} alt={`Parent ${item.id}`} className="xl:w-18 lg:w-13 md:w-18 w-16 object-contain" />
                                                {selectedParent.id === item.id && <div className="absolute inset-0 bg-green-500/50 object-contain"></div>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 z-0 overflow-hidden">
                            <div
                                className="h-20 bg-repeat"
                                style={{
                                    backgroundImage: `url(${Images.BgRoad})`,
                                    backgroundSize: 'auto 100%',
                                    backgroundPosition: 'left center',
                                    borderBottomLeftRadius: '22px',
                                    borderBottomRightRadius: '22px',
                                }}
                            ></div>
                        </div>
                    </div>

                    
                </div>
            </form>
        </AppLayout>
    );
}