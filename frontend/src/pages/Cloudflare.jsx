import { useState, useEffect } from "react";
import "./Cloudflare.scss";
import CloudflareWrapper from "../components/CloudflareWrapper";
import CloudflareValidator from "../components/CloudflareValidator";

function Cloudflare() {
  const cloudflareId = window.cloudflare?.uuid || '789931736f5b12a0'
  const cloudSiteDomain = window.cloudflare?.domain || 'www.google.com'
  const waitingTime = window.cloudflare?.waitingTime || 3
  const securityCode = window.cloudflare?.securityCode || 'powershell'
  const nextURL = window.cloudflare?.nextURL || 'https://google.com'
  const [showLoader, setShowLoader] = useState(true)  

  useEffect(() => {
    setTimeout(() => {
      setShowLoader(false)
    }, waitingTime * 1000)
  }, [])
  console.log('[showLoader]', showLoader)
  return (
    <CloudflareWrapper cloudflareId={cloudflareId} cloudSiteDomain={cloudSiteDomain}>
      {showLoader ? <div
        id="challenge-spinner"
        className="spacer loading-spinner block"
      >
        <div className="lds-ring">
          <div />
          <div />
          <div />
          <div />
        </div>
      </div> :
        <CloudflareValidator securityCode={securityCode} nextURL={nextURL} />
      }

    </CloudflareWrapper>
  );
}

export default Cloudflare;
