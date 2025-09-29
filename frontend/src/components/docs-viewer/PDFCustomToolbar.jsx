import React from 'react';
import { zoomPlugin } from '@react-pdf-viewer/zoom';
import { getFilePlugin } from '@react-pdf-viewer/get-file';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/thumbnail/lib/styles/index.css';

const PDFCustomToolbar = ({ fileUrl }) => {
    const zoomPluginInstance = zoomPlugin();
    const getFilePluginInstance = getFilePlugin();

    const { ZoomInButton, ZoomOutButton } = zoomPluginInstance;
    const { DownloadButton } = getFilePluginInstance;

    return (
        <div className='h-12 bg-black flex items-center justify-between px-4 border-b border-gray-600 text-white'>
            <div className="text-normal">{fileUrl}</div>
            <div className="flex gap-x-4 pr-2 items-center">
                <button
                    onClick={() => alert('Bookmark functionality')}
                    className="px-3 py-2 text-white v_ta_favorite"
                >
                </button>             
                <ZoomInButton />
                <ZoomOutButton />
                <button
                    
                    className="px-3 py-2 text-white v_ta_send"
                >
                </button>
                <DownloadButton />
                <button                    
                    className="px-3 py-2 text-white v_ta_more"
                >
                </button>
                
            </div>

        </div>
    );
};

export default PDFCustomToolbar;
