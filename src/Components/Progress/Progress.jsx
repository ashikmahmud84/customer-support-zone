import React from 'react';
import Vector1 from './vector1.png'

const Progress = ({ tasksCount, resolvesCount }) => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 container mx-auto my-[80px]'>
            {/* in-progress */}
            <div className='relative'>
                <img className='absolute' src={Vector1} alt="" />
                <div className='flex flex-col justify-center items-center 
                bg-gradient-to-r from-[#632EE3] to-[#9F62F2] h-[250px] rounded-xl'>
                    <h2 className='text-white text-2xl'>In-Progress</h2>
                    <h2 className='text-white font-bold text-6xl'>{tasksCount}</h2>
                    <img className='absolute top-0 right-0 scale-x-[-1]' src={Vector1} alt="" />
                </div>
            </div>
            {/* resolved */}
            <div className='relative'>
                <img className='absolute' src={Vector1} alt="" />
                <div className='flex flex-col justify-center items-center 
                bg-gradient-to-r from-[#54CF68] to-[#00827A] h-[250px] rounded-xl'>
                    <h2 className='text-white text-2xl'>Resolved</h2>
                    <h2 className='text-white font-bold text-6xl'>{resolvesCount}</h2>
                    <img className='absolute top-0 right-0 scale-x-[-1]' src={Vector1} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Progress;