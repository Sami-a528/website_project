import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
    return (
        <div id='right' className='h-full w-2/3 mb-3 p-6 flex flex-nowrap gap-4 items-center justify-between overflow-x-auto rounded-4xl'>
            {props.users.map((el, idx) => {
                return <RightCard key={idx} id={idx} img={el.img} info={el.info} tag={el.tag} color={el.color} />
            })}
        </div>
    )
}

export default RightContent