import AppShowcase from "@/components/AppShowcase";
import CoreValues from "@/components/CoreValues";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Partner from "@/components/Partner";
import PricingModel from "@/components/PricingModel";
import Problem from "@/components/Problem";
import Quiz from "@/components/Quiz";
import RevealObserver from "@/components/RevealObserver";
import SvgDefs from "@/components/SvgDefs";
import Toast from "@/components/Toast";
import Waitlist from "@/components/Waitlist";

// 설치한 앱에서 메인(/)으로 들어오면 화면이 그려지기 전에 앱 화면으로 보냅니다.
// 앱 안의 "홈페이지 보기"나 /#waitlist 같은 링크로 온 경우에는 홈페이지를 그대로 보여줍니다.
const OPEN_APP = `(function(){
  var installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  var fromApp = document.referrer.indexOf(location.origin + "/app") === 0;
  if (installed && !location.hash && !fromApp) location.replace("/app");
})()`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OPEN_APP }} />
      <SvgDefs />
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <AppShowcase />
      <PricingModel />
      <CoreValues />
      <Quiz />
      <Partner />
      <Waitlist />
      <Faq />
      <FinalCta />
      <Footer />
      <Toast />
      <RevealObserver />
    </>
  );
}
