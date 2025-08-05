import Images from '@/themes';
import React, { JSX } from 'react';

type MissionBgPropsType = {
    children: React.ReactNode;
};

const MissionBgProps = ({ children }: MissionBgPropsType): JSX.Element => {
    return (
        <div>
            <img src={Images.cloud1} className="pointer-events-none absolute top-0 right-0 z-[-1] h-[100px] w-[250px]" />
            <img src={Images.cloud2} className="pointer-events-none absolute top-30 left-0 z-[-1] h-[100px] w-[250px]" />
            <img src={Images.cloud2} className="pointer-events-none absolute bottom-3 left-0 z-[-1] h-[100px] w-[250px]" />
            {children}
        </div>
    );
};

export default MissionBgProps;
