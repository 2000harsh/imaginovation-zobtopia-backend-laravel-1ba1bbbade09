import Images from '@/themes';

interface Props {
  total: number;
  current: number;
  progressed: number;
}

export default function QuestionProgress({ total, current, progressed }: Props) {
  // Split total into 4 roughly equal parts
  const quarterSize = Math.ceil(total / 4);

  // Get avatar based on current index
  const getAvatar = (idx: number) => {
    if (idx < quarterSize) return Images.ProgressAvatar1;
    if (idx < quarterSize * 2) return Images.ProgressAvatar2;
    if (idx < quarterSize * 3) return Images.ProgressAvatar3;
    return Images.ProgressAvatar4;
  };

  return (
    <div className="w-full rounded-[12px] bg-black py-2 overflow-x-auto">
      <div className="relative flex items-center justify-between px-4 min-w-max">
        <div className="absolute top-1/1.5 left-0 right-0 h-1 bg-white z-0" />

        {Array.from({ length: total }).map((_, idx) => (
          <div key={idx} className="relative z-10 flex items-center justify-center">
            {idx === current ? (
              <img src={getAvatar(idx)} alt="" className="pb-2" />
            ) : (
              <div
                className={`h-5 w-5 rounded-full border-2 ${
                  idx <= progressed ? 'border-white bg-green-500' : 'border-white bg-black'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

