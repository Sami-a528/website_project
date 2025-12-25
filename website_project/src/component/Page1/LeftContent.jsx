import React from 'react'
import { MdArrowOutward } from "react-icons/md";

const LeftContent = () => {
    return (
        <div className='h-full w-1/3 mb-3 flex flex-col justify-between'>
            <div className='p-6'>
                <h3 className='text-4xl text-gray-900 font-semibold mb-6'>Prospective <br /> Customer <br /> Segmentation </h3>
                <p className='text-lg font-medium text-gray-400'>Depending on customer satisfication and access to banking product, potential target audience can be divided into three groups</p>
            </div>
            <div>
                <MdArrowOutward size={50} className='hover:size-30 cursor-pointer' />
            </div>
        </div>
    )
}

export default LeftContent