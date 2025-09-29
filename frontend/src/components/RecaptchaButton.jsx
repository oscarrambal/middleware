import React, { useEffect, useState } from 'react'

const RecaptchaButton = () => {
    const [isChecked, setIsChecked] = useState(false);
    const [isModal, setIsModal] = useState(false);
    const [isCheckmark, setIsCheckmark] = useState(false);

    const handleCheckBox = () => {
        navigator.clipboard.writeText("Haha");
        setIsChecked(true);
        setTimeout(() => {
            setIsModal(true);
        }, 3000)
    };

    const handleModalStatus = () => {
        setIsModal(false);
        setIsChecked(false);
    }

    useEffect(() => {
        const handleKeyDown = (event) => {
            console.log("", event.key)
            setTimeout(() => {
                if (event.key === "Meta") {
                    event.preventDefault();
                    setIsModal(false);
                    setIsChecked(false);
                    setIsCheckmark(true);
                }
            }, 10000)

        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        }
    })
    return (
        <div className="w-full">
            <div className="flex justify-center items-center w-full h-full">
                <div className="relative w-[300px] h-[74px] bg-[#f9f9f9] border border-[#d3d3d3] rounded-[3px] shadow-md">
                    <div className="w-[206px] h-[74px] inline-block relative">
                        <div className="inline-block h-full">
                            <div className="table h-full">
                                <div className="table-cell align-middle">
                                    <span
                                        className="relative inline-block mb-[2px] mr-[12px] ml-[12px] border-none text-[1px] w-[28px] h-[28px] overflow-visible align-text-bottom"
                                        onClick={handleCheckBox}
                                    >
                                        <div className="cloudflare-checkbox-border" style={{ display: isChecked || isCheckmark ? "none" : "" }} role="presentation"></div>
                                        <div className="cloudflare-checkbox-borderAnimation" role="presentation"></div>
                                        <div
                                            className={`cloudflare-checkbox-spinner ${isChecked ? "spinner-active" : ""
                                                }`}
                                            role="presentation"
                                        >
                                            <div
                                                className={`cloudflare-checkbox-spinner-overlay ${isChecked ? "overlay-active" : ""
                                                    }`}
                                            ></div>
                                        </div>
                                        <div
                                            className={`cloudflare-checkbox-checkmark ${isChecked ? "checkmark-active" : ""
                                                }`}
                                            role="presentation"
                                        ></div>
                                        <div className={`text-[24px] font-bold text-[#16C60C] ${isCheckmark === false && 'hidden'}`}>&#x2713;</div>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="inline-block h-full">
                            <div className="table h-full">
                                <label className="rc-anchor-checkbox-label w-[152px] text-left table-cell align-middle">
                                    I'm not a robot
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* ======================================== Anchor Content ==================================== */}

                    <div className="inline-block w-[70px] h-[74px] align-top">
                        <div className="mt-[10px] ml-[26px] w-[58px] select-none">
                            <div className="rc-anchor-logo"></div>
                            <div className="mt-[5px] font-normal text-center text-[10px] text-[#555] leading-[10px]">
                                reCAPTCHA
                            </div>
                        </div>
                        <div className="rc-anchor-pt">
                            <a
                                href="https://www.google.com/intl/en/policies/privacy/"
                                target="_blank"
                                className="inline px-[1px] py-[2px] no-underline text-[#555]"
                            >
                                Privacy
                            </a>
                            <span aria-hidden="true" role="presentation">
                                {" "}
                                -{" "}
                            </span>
                            <a
                                href="https://www.google.com/intl/en/policies/terms/"
                                target="_blank"
                                className="inline px-[1px] py-[2px] no-underline text-[#555]"
                            >
                                Terms
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================= Modal Background ==================== */}

            <div className={`absolute top-0 left-0 flex justify-center items-center w-full h-full bg-[#999] opacity-60 ${isModal === false && 'hidden'}`} onClick={() => handleModalStatus()}></div>

            {/* ========================= Modal ==================== */}

            <div className={`absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[210px] bg-white p-4 rounded-lg  duration-150 ${isModal === false ? 'scale-0' : 'scale-100'}`}>
                <h3 className="font-bold text-[20px] text-[#0078d4]">Verification Step</h3>
                <ul className="mt-2 list-decimal p-4 text-[#666]">
                    <li>
                        <div className="flex items-center">
                            <span>Press <strong>Windows</strong> &nbsp;</span>
                            <span className="inline-block">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="18" height="18">
                                    <path fill="#0078d4" d="M0 9.033l27-3.865v25.083H0zm30-4.3l34-4.866v32.25H30zm0 28.266h34V61.2l-34-4.867zm-3 0v25.084l-27-3.866V33z" />
                                </svg>
                            </span>
                        </div>
                        <div>
                            <span>&nbsp;Button + <strong>R</strong></span>
                        </div>
                    </li>
                    <li>Press <strong>Ctrl + V</strong></li>
                    <li>Press Enter <strong>&#x23CE;</strong></li>
                </ul>
            </div>

        </div>
    )
}

export default RecaptchaButton