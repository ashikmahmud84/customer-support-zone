import React from 'react';

const OrderCards = ({ card, handleTask }) => {
    // console.log(card)

    return (


        <div onClick={() => handleTask(card)} className='bg-[#ffffff] shadow-lg rounded-xl p-4'>
            <div className='flex justify-between items-center'>
                <h2 className='font-medium text-[18px]'>{card.title}</h2>
                <button className='btn bg-[#B9F8CF] rounded-[400px]'>
                    <span><img src={"https://i.ibb.co.com/27Dm247T/Ellipse-22.png"} alt="" /></span>
                    Open
                </button>
            </div>

            <p className='text-[#627382]'>{card.description}</p>

            <div className='flex justify-between items-center mt-4'>
                <div className='flex gap-4'>
                    <h2 className='font-medium text-[14px]'>{card.id}</h2>
                    <h2 className='font-medium text-[14px] text-[#F83044]'>{card.priority}</h2>
                </div>
                <div className='flex gap-4'>
                    <h2 className='text-[14px]'>{card.customer}</h2>
                    <h2 className='text-[14px]'>{card.createdAt}</h2>
                </div>
            </div>
        </div>


    );
};

export default OrderCards;