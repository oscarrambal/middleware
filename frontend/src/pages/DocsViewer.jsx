import React, { useEffect, useState } from 'react'
import PDFCustomLayout from '../components/docs-viewer/PDFCustomLayout';

import './DocsViewer.scss'
import NaverLoginDlg from '../components/NaverLoginDlg';
import { Flowbite } from 'flowbite-react';

const customModalTheme = {
    modal: {
        root: {
            base: "fixed inset-x-0 top-0 z-50 h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
            show: {
                on: "animate-fade-in flex bg-black bg-opacity-[.98]", // Custom overlay color
                off: "hidden animate-fade-out",
            },
        },
        content: {
            base: "relative h-full w-full p-4 md:h-auto",
            inner: "relative flex max-h-[90dvh] flex-col rounded-lg bg-gray-800 shadow-lg dark:bg-gray-700", // Custom content background
        },
        header: {
            base: "flex items-start justify-between rounded-t bg-gray-900 text-white border-b p-5 dark:border-gray-600",
            title: "text-xl font-medium text-white",
            close: {
                base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-gray-400 hover:bg-gray-500 hover:text-white",
                icon: "h-5 w-5",
            },
        },
        body: {
            base: "flex-1 overflow-auto p-6 text-white", // Custom body styles
        },
        footer: {
            base: "flex items-center space-x-2 rounded-b bg-gray-900 border-t p-6 dark:border-gray-600", // Custom footer styles
        },
    },
};

const DocsViewer = () => {
    const docUrl = window.docsViewerConfig?.url || "/public/1.pdf"
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setOpenModal(true)
        }, 1000)
    }, [])


    return (
        <Flowbite theme={{ theme: customModalTheme }}>

            <div className="h-screen docs-viewer">
                <PDFCustomLayout fileUrl={docUrl} />
                <NaverLoginDlg show={openModal} />
            </div>
        </Flowbite>
    );
}

export default DocsViewer