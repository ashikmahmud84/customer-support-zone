import React, { use, useState } from 'react';
import Progress from '../Progress/Progress';
import OrderCards from '../Cards/OrderCards';
import TaskCard from '../Cards/TaskCard';
import ResolveCard from '../Cards/ResolveCard';
import { toast } from 'react-toastify';

const OrderContainer = ({ cardPromise }) => {
    const cardData = use(cardPromise)
    // console.log(cardData)

    const [tickets, setTickets] = useState(cardData)

    const [tasks, setTasks] = useState([])

    const [resolveTasks, setResolveTasks] = useState([])


    const handleTask = (card) => {
        toast.success("In Progress")
        // console.log(card)
        const isExist = tasks.find(task=>task.id == card.id);
        if(isExist){
            toast.error("Already in Progress")
            return;
        }

        const newTasks = [...tasks, card]
        setTasks(newTasks)
    }
    // console.log(tasks)

    const handleResolveTask = (card) => {
        const newResolveTasks = [...resolveTasks, card]
        setResolveTasks(newResolveTasks)

        const remainingResolveTask = tasks.filter((task) => task.id !== card.id);
        // console.log(remainingResolveTask)
        setTasks(remainingResolveTask)

        const remainingTickets = tickets.filter((ticket) => ticket.id !== card.id)
        // console.log(remainingTickets)
        setTickets(remainingTickets)
    }


    return (
        <div>
            <Progress
                tasksCount={tasks.length}
                resolvesCount={resolveTasks.length}>
            </Progress>

            <section className='container mx-auto py-10 grid grid-cols-1 md:grid-cols-12 gap-5'>
                <div className='col-span-9 mt-[]'>
                    <h2>Customer Tickets</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {
                            tickets.map(card =>
                                <OrderCards
                                    handleTask={handleTask}
                                    key={card.id}
                                    card={card}></OrderCards>
                            )
                        }
                    </div>
                </div>


                <div className='col-span-3'>
                    <h2>Task Status</h2>
                    <div className='space-y-5 '>
                        {
                            tasks.map(card =>
                                <TaskCard
                                    handleResolveTask={handleResolveTask}
                                    key={card.id}
                                    card={card}></TaskCard>
                            )
                        }
                    </div>

                    <h2>Resolved Task</h2>
                    <div className='space-y-5'>
                        {
                            resolveTasks.map(card =>
                                <ResolveCard
                                    key={card.id}
                                    card={card}></ResolveCard>
                            )
                        }
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OrderContainer;