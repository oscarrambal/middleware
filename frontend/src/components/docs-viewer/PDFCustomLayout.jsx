import React, { useEffect } from 'react';
import { Viewer, Worker, SpecialZoomLevel } from '@react-pdf-viewer/core';
import { bookmarkPlugin } from '@react-pdf-viewer/bookmark';
import { zoomPlugin } from '@react-pdf-viewer/zoom';
import { thumbnailPlugin } from '@react-pdf-viewer/thumbnail';
import { getFilePlugin } from '@react-pdf-viewer/get-file';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/thumbnail/lib/styles/index.css';
import PDFCustomToolbar from './PDFCustomToolbar';

const PDFCustomLayout = ({ fileUrl }) => {
    const bookmarkPluginInstance = bookmarkPlugin();
    const zoomPluginInstance = zoomPlugin();
    const thumbnailPluginInstance = thumbnailPlugin();
    const getFilePluginInstance = getFilePlugin();
    const { Thumbnails } = thumbnailPluginInstance;

    return (
        <div className="pdfviewer h-screen bg-black text-white">
            <PDFCustomToolbar fileUrl={fileUrl} />
            <div className="flex h-[calc(100vh-48px)] bg-black text-white">
                {/* Sidebar with thumbnails */}
                <div className="w-52 border-r border-gray-600 overflow-y-auto">
                    <Thumbnails />
                </div>

                {/* Main content area */}
                <div className="flex flex-1 flex-col">
                    {/* Header */}


                    {/* PDF Viewer */}
                    <div className="flex-1 overflow-hidden">
                        <Worker workerUrl={'/pdf.worker.min.js'}>
                            <Viewer
                                fileUrl={fileUrl}
                                plugins={[
                                    bookmarkPluginInstance,
                                    zoomPluginInstance,
                                    thumbnailPluginInstance,
                                    getFilePluginInstance,
                                ]}
                                defaultScale={SpecialZoomLevel.PageFit}
                            />
                        </Worker>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PDFCustomLayout;
