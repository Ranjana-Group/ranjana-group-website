import Script from "next/script";

const valid = (value: string | undefined, pattern: RegExp) => {
  const v = value?.trim();
  return v && pattern.test(v) ? v : null;
};

const GTM = valid(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/);
const GA = valid(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]+$/);

/**
 * Google Tag Manager or Analytics 4. Off until an ID is set. If both are
 * set only GTM loads (configure GA4 inside it) so visits are not counted
 * twice. The Privacy Policy says no analytics are used: update it first.
 */
export function Analytics() {
  if (GTM) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}
      </Script>
    );
  }
  if (GA) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA}');`}
        </Script>
      </>
    );
  }
  return null;
}
