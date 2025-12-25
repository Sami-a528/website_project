import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Center = (props) => {

    return (
        <div className='py-4 px-16 flex items-center justify-between gap-10 h-[90vh]'>
            <LeftContent />
            <RightContent users={props.users} />
        </div>
    )
}

export default Center