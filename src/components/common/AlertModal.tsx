import React, { type Dispatch, type SetStateAction } from 'react';

interface Props {
    txt : string;
    onClose : Dispatch<SetStateAction<boolean>>;
}
export default function AlertModal({txt, onClose} : Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-[51]">
        <div className="absolute inset-0 bg-black opacity-50" onClick={()=>onClose(false)} ></div>
        <div className='relative bg-white rounded-lg shadow-lg p-6 z-11'>
            <div>{txt}</div>
        </div>
    </div>
  )
}
