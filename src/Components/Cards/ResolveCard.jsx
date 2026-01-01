import React from 'react';

const ResolveCard = ({card}) => {
    return (
        <div className="shadow-lg bg-[#e0e7ff] p-4 rounded-lg">
            <h1 className="md:text-left">{card.title}</h1>
        </div>

    );
};

export default ResolveCard;