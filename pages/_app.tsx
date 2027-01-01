import "./styles/index.css";
import "animate.css";
import "./styles/toastify.css";
import "./styles/skeleton.scss";
import "tippy.js";
import "tippy.js/dist/tippy.css";
import "tippy.js/animations/scale.css";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { AppProps } from "next/app";
import * as ga from "../lib/ga";
import ErrorBoundary from "components/error/errorBoundary";

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (!localStorage.getItem("theme")) {
      localStorage.setItem("theme", "dark");
    }

    if (!localStorage.getItem("debug")) {
      localStorage.setItem("debug", "true");
    }

    if (window.location.href.includes("demo=true")) {
      window.location.replace("/demo");
    }

    console.log(
      "%c🚀 Welcome to Discord Package 🚀\nPlease Report bugs to @peterhanania",
      "font-size: 1.5rem; font-weight: bold; color: #fff; background: #000; padding: 0.5rem;"
    );
    console.log(
      "%cMake sure to join the Discord server and leave your ideas, bug reports, and feedback to improve the service!",
      "font-size: 0.8rem; font-weight: bold; color: #fff; background: #000; padding: 0.3rem;"
    );
  }, []);

  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      ga.pageview(url);
    };
    //When the component is mounted, subscribe to router changes
    //and log those page views
    router.events.on("routeChangeComplete", handleRouteChange);

    // If the component is unmounted, unsubscribe
    // from the event with the `off` method
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <ErrorBoundary>
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}
