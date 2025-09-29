import React from 'react'
import { Button, Modal } from "flowbite-react";
import Logo from '../assets/logo.png'
import IDPhoneIcon from '../assets/id-phone.png'
import QrCodeIcon from '../assets/qr-code.png'


const NaverLoginDlg = ({ show }) => {

    return (
        <Modal dismissible={false} show={show} size="lg" >
            <div className='w-full h-full bg-white min-w-[560px] py-10 px-12 border rounded'>
                <div className='header_inner mb-[40px] flex justify-center text-center'>
                    <a href="https://www.google.com" className=''>
                        <img src={Logo} className='w-[155px] h-[30px]' />
                    </a>
                </div>
                <div id="container w-full">
                    <div className="content w-full rounded bg-gray-100">
                        <div className="login_wrapper">
                            <ul className="hidden text-sm font-normal text-center text-gray-700 sm:flex dark:divide-gray-700 dark:text-gray-400 rounded-t-[10px] cursor-pointer">
                                <li className="w-full focus-within:z-10 border-gray-200">
                                    <span className="inline-block w-full p-4 bg-white rounded-t-[10px] border-l border-t border-r hover:text-gray-900 focus:ring-4 focus:ring-blue-300 focus:outline-none flex items-center justify-center gap-x-2">
                                        <img src={IDPhoneIcon} className='w-4 h-4' />
                                        <span>ID/Phone number</span>
                                    </span>
                                </li>
                                <li className="w-full focus-within:z-10 border-gray-200">
                                    <a href="https://nid.naver.com/nidlogin.login#none" className="inline-block w-full p-4 text-gray-500 bg-gray-100 border-r border-gray-200 hover:text-gray-900 hover:bg-gray-50 focus:ring-4 focus:ring-blue-300 focus:outline-none flex items-center justify-center gap-x-2">
                                        <img src={QrCodeIcon} className='w-4 h-4' />
                                        <span>QR code</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className='bg-white p-6 border-b border-l rounded-b-lg rounded-r-lg border-r '>
                            <div className="w-full">
                                <div className="relative w-full group h-[52px]">
                                    <input
                                        type="text"
                                        id="name"
                                        className="h-full peer w-full border-l border-r border-t rounded-t-lg border-gray-300 bg-transparent pt-5 py-1 text-gray-900 placeholder-transparent text-[12px]  focus:border-[#03C75A] 
                                        group-focus-within:border-[#03C75A] 
                                        group-focus-within:pt-5
                                        group-focus-within:border-2
                                        group-focus-within:outline-none 
                                        "
                                        style={{ boxShadow: "none" }}
                                        placeholder="ID or Phone number"
                                    />
                                    <label
                                        htmlFor="name"
                                        className="absolute !left-4 !top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:text-gray-400 group-focus-within:text-green-500 group-focus-within:text-xs group-focus-within:!top-1"
                                    >
                                        ID or Phone number
                                    </label>
                                </div>

                                <div className="relative w-full group h-[52px]">
                                    <input
                                        type="password"
                                        id="password"
                                        className="h-full  peer w-full border-l border-r border-b rounded-b-lg border-gray-300 bg-transparent pt-5 py-1 text-gray-900 placeholder-transparent text-[12px]  focus:border-[#03C75A] 
                                        group-focus-within:border-[#03C75A] 
                                        group-focus-within:pt-5
                                        group-focus-within:border-2
                                        group-focus-within:outline-none 
                                     "
                                        style={{ boxShadow: "none" }}
                                        placeholder="password"
                                    />
                                    <label
                                        htmlFor="password"
                                        className="absolute !left-4 !top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:text-gray-400 group-focus-within:text-green-500 group-focus-within:text-xs group-focus-within:!top-1"
                                    >
                                        Password
                                    </label>
                                </div>
                            </div>
                            <div className="w-full mt-8">
                                <button type="button" className="w-full text-white bg-[#03C75A] hover:bg-[#03A73A] focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Sign in</button>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 text-center tracking-[-0.5px]">
                        <span className="text-[#888] text-sm">
                            Forgot your <a href="https://nid.naver.com/user2/api/route?m=routePwInquiry&lang=en_US" className="text-[#888] underline text-sm">Password</a> or <a href="https://nid.naver.com/user2/api/route?m=routeIdInquiry&lang=en_US" className="text-[#888] underline text-sm">ID</a>
                        </span>
                        <a href="https://nid.naver.com/user2/V2Join?m=agree&lang=en_US&realname=N" className="text-[#888] underline text-sm relative ml-4  pl-4 before:content-[''] before:absolute before:top-[5px] before:left-[0px] before:w-[1px] before:h-[10px] before:rounded-[0.5px] before:bg-[#dadada]">
                            <span>Sign up</span>
                        </a>
                    </div>

                </div>
                <div>
                    <div className="w-full mt-12">
                        <div className="text-xs text-[#888] text-center flex items-center justify-center gap-x-2 tracking-[-0.5px]">
                            <a id="fot.naver" target="_blank" href="https://www.navercorp.com" className="m-0 p-0 h-[15px] flex items-center">
                                <img src={Logo} className='w-[70px] h-[15px] inline-block' width={70} height={15}/>
                            </a>
                            <span className="">Copyright</span>
                            <span className="text-black">© NAVER Corp.</span>
                            <span className="text">All Rights Reserved.</span>
                        </div>
                    </div>
                </div>
            </div>


        </Modal>
    )
}

export default NaverLoginDlg