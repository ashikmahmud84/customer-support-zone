import React from 'react';

const TaskCard = ({ card, handleResolveTask }) => {
    return (
        <div className="p-5 text-center shadow-lg bg-[#ffffff] rounded-lg">
            <h1 className="md:text-left">{card.title}</h1>
            <button onClick={()=>handleResolveTask(card)} 
            className=" md:w-full bg-[#02A53B] p-2 mt-2 rounded-lg ">Complete</button>
        </div>

    );
};

export default TaskCard;