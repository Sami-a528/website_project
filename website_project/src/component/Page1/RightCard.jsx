import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const RightCard = (props) => {
    return (
        <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
            <img src={props.img} alt="Picture" className='h-full w-full object-cover' />
            <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
                <h1 className='bg-white rounded-full h-8 w-8 text-center font-semibold text-2xl hover:bg-gray-400 cursor-pointer'>{props.id+1}</h1>
                <div className=''>
                    <p className='text-sm w-[90%] text-white mb-14 leading-relaxed'>{props.info}</p>
                    <div className='flex items-center justify-between'>
                        <button style={{backgroundColor:props.color}} className='text-white px-3 py-1 cursor-pointer rounded-full text-center'> {props.tag}</button>
                        <button className= 'cursor-pointer px-3 py-1 rounded-full '><FaArrowRight/></button> 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCard