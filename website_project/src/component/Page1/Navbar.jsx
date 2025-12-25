import React from 'react'

const Navbar = () => {
    return (
        <div className='flex text-center justify-between py-8 px-16'>
            <h4 className='bg-black rounded-full px-3 py-2 text-xs tracking-widest text-white hover:bg-gray-600 cursor-pointer hover:text-gray-300'>Target Audience</h4>
            <button className='bg-gray-200 px-3 py-2 rounded-full tracking-widest text-xs hover:text-gray-500 hover:bg-gray-100 cursor-pointer'>DIGITAL BANKING PLATFORM</button>
        </div>
    )
}

export default Navbar