import { Button } from '@/components/ui/button';
import Images from '@/themes';
import ToggleSwitch from '@/components/toogle-switch';

interface PracticeCardProps {
  title: string;
  image?: string;
  onEdit?: () => void;
  onView?: () => void;
  onDelete?: () => void;
  onToggleArchive?: (value: boolean) => void;
  isArchived?: boolean;
  onToggleStatus?: (value: boolean) => void;
  isActive?: boolean;
}

const PracticeCard = ({
  title,
  image = Images.multipleQuestionImage,
  onEdit,
  onView,
  onDelete,
  onToggleArchive,
  isArchived,
  onToggleStatus,
  isActive,
}: PracticeCardProps) => {
  return (
    <div className="bg-white w-full flex lg:flex-row flex-col border-3 rounded-3xl p-4">
      <div className="lg:w-[45%] w-full">
        <img src={image} className="w-[200px] h-[140px]" />
      </div>
      <div className="lg:w-[55%] w-full flex flex-col justify-center">
        <span className="text-[22px] font-bold mb-4">{title}</span>
        <div className="flex justify-between items-center">
          <Button variant="secondary" className="px-10" onClick={onEdit}>
            Edit
          </Button>
          <Button className="px-9" onClick={onView}>
            VIEW
          </Button>
          {/* <ToggleSwitch
            enabled={isArchived ?? false}
            onChange={onToggleArchive}
          /> */}
          <ToggleSwitch
            enabled={isActive ?? false}
            onChange={onToggleStatus}
          />
        </div>
      </div>
    </div>
  );
};

export default PracticeCard;
