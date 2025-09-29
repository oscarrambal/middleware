import React from 'react'
import { zoomPlugin } from '@react-pdf-viewer/zoom';
import '@react-pdf-viewer/core/lib/styles/index.css';

const PDFCustomZoomButtons = () => {
    const zoomPluginInstance = zoomPlugin();

    const { ZoomInButton, ZoomOutButton } = zoomPluginInstance;

    return (
        <div className="flex gap-4">
            {/* Custom Zoom In Button */}
            <ZoomInButton>
                {(props) => (
                    <button
                        onClick={props.onClick}
                        className="p-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                    >
                        {/* Custom Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 4.5v15m7.5-7.5h-15"
                            />
                        </svg>
                    </button>
                )}
            </ZoomInButton>

            {/* Custom Zoom Out Button */}
            <ZoomOutButton>
                {(props) => (
                    <button
                        onClick={props.onClick}
                        className="p-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                    >
                        {/* Custom Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.5 12h15"
                            />
                        </svg>
                    </button>
                )}
            </ZoomOutButton>
        </div>
    );
};

export default PDFCustomZoomButtons;
