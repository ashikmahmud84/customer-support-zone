import React from 'react';

const Footer = () => {
    return (
        <div className='bg-black'>
            <div className='flex flex-col gap-[80px]  mt-[80px] mb-[80px] p-[80px] 
        container mx-auto'>
                <div className='flex flex-col md:flex-row gap-[100px]'>

                    <div className=''>
                        <h2 className='text-white'>CS — Ticket System</h2>
                        <p className='text-[#A1A1AA]'>Lorem Ipsum is simply dummy text of the <br />
                            printing and typesetting industry. Lorem <br /> Ipsum has been the industry's
                            standard <br /> dummy text ever since the 1500s, when an <br /> unknown printer took a
                            galley of type and <br /> scrambled it to make a type specimen book.</p>
                    </div>

                    <div className='text-[#A1A1AA] w-[120px]'>
                        <h2 className='text-white'>Company</h2>
                        <p>About Us</p>
                        <p>Our Mission</p>
                        <p>Contact Saled</p>
                    </div>

                    <div className='text-[#A1A1AA] w-[160px]'>
                        <h2 className='text-white'>Services</h2>
                        <p>Products & Services</p>
                        <p>Customer Stories</p>
                        <p>Download Apps</p>
                    </div>

                    <div className='text-[#A1A1AA] w-[160px]'>
                        <h2 className='text-white'>Information</h2>
                        <p>Privacy Policy</p>
                        <p>Terms & Conditions</p>
                        <p>Join Us</p>
                    </div>
                    <div className='text-[#A1A1AA] w-[220px]'>
                        <h2 className='text-white'>Social Links</h2>
                        <p>@CS — Ticket System</p>
                        <p>@CS — Ticket System</p>
                        <p>@CS — Ticket System</p>
                        <p>support@cst.com</p>
                    </div>

                </div>

                <div className='border-t border-gray-100'>
                    <h2 className='text-white text-center mt-5'>© 2025 CS — Ticket System. All rights reserved.</h2>
                </div>
            </div>
        </div>


    );
};

export default Footer;