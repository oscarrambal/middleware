import React from 'react'

const CloudflareWrapper = ({ children, cloudflareId, cloudSiteDomain }) => {
    return (
        <div className='w-screen h-screen flex flex-col justify-between'>
            <div className="main-wrapper" role="main">
                <div className="main-content">
                    <h1 className="zone-name-title h1"> <img src="data" className="w-4 h-4" alt="Icon for www.perplexity.ai" />{cloudSiteDomain}</h1>
                    <h2 className="h2 mb-8" id="challenge-running">
                        Checking if the site connection is secure
                    </h2>
                    <div id="challenge-stage" style={{ display: "none" }} />
                    {children}
                    <div id="challenge-body-text" className="core-msg spacer">
                        {cloudSiteDomain} needs to review the security of your connection
                        before proceeding.
                    </div>
                </div>
            </div>
            <img src="data:," style={{ display: "none" }} />
            <div className="footer" role="contentinfo">
                <div className="footer-inner">
                    <div className="clearfix diagnostic-wrapper">
                        <div className="ray-id">
                            Ray ID: <code>{cloudflareId}</code>
                        </div>
                    </div>
                    <div className="text-center">
                        Performance &amp; security by{" "}
                        <a
                            rel="noopener noreferrer"
                            href="https://www.cloudflare.com/?utm_source=challenge&utm_campaign=j"
                            target="_blank"
                        >
                            Cloudflare
                        </a>
                    </div>
                </div>
            </div>
            <span id="trk_jschal_js" />
        </div>
    )
}

export default CloudflareWrapper