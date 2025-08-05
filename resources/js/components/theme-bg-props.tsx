import Images from '@/themes'
import React, { JSX } from 'react'

type ThemeBgPropsType = {
  children: React.ReactNode;
};

const ThemeBgProps = ({ children }: ThemeBgPropsType):JSX.Element => {
  return (
    <div>
      <img src={Images.BPPattern} className="fixed inset-0 pointer-events-none w-full" />
        {children}
    </div>
  )
}

export default ThemeBgProps
