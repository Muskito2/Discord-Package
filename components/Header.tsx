import { useState } from "react";
import { Dialog, Transition, DialogBackdrop } from "@headlessui/react";
import Image from "next/image";

import Link from "next/link";
import { useRouter } from "next/router";
import { IconPackage, IconSettings } from "@tabler/icons-react";

import { SettingsDialog } from "./settings";

export default function Header() {
  const { basePath } = useRouter();
  const [help, setHelp] = useState(false);
  const [settings, setSettings] = useState(false);
  const [info, setInfo] = useState(false);
  const [tutorial, setTutorial] = useState(false);

  return (<>
    <Transition
      show={tutorial}
      enter="transition-opacity delay-200 duration-200"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
      as="div"
    >
      <Dialog
        onClose={() => {
          setTutorial(false);
        }}
        className="fixed z-[999999] inset-0 overflow-y-auto"
      >
        <div className="flex items-center justify-center min-h-screen">
          <DialogBackdrop className="fixed inset-0  bg-black/30" />
          <div className="relative p-4 w-full max-w-4xl md:h-auto h-full">
            <div className="relative shadow-lg bg-[#36393f] ">
              <div className="flex justify-between items-center p-5 rounded-t bg-[#2b2d31]">
                <h3
                  className="text-xl font-medium text-white uppercase"
                  style={{
                    fontFamily:
                      "Ginto,system-ui,-apple-system,BlinkMacSystemFont,Helvetica Neue,Helvetica,Arial,sans-serif",
                  }}
                >
                  tutorials
                </h3>
                <button
                  onClick={() => {
                    setTutorial(false);
                  }}
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-[#2f3136] hover:text-gray-200 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <div className="overflow-y-auto h-[560px] px-5 py-2">
                <code className="dark:text-white text-black font-bold">
                  🎇 If you made a video about DP, make sure to join the
                  discord and let us know! 🎊
                </code>
                <div>
                  <span className="dark:text-white text-black font-bold text-xl">
                    1. Tutorial by{" "}
                    <a
                      href="https://www.youtube.com/c/MrMothDevs"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:transition-all duration-200 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-600 font-bold px-1 "
                    >
                      <b>Mr Moth Devs</b>
                    </a>
                  </span>
                  <div className="py-3">
                    <iframe
                      width="560"
                      height="315"
                      src="https://www.youtube-nocookie.com/embed/m5BSKDi-4gk"
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              </div>

              <div className="flex items-center p-6 space-x-2 rounded-b bg-[#2b2d31]">
                <button
                  onClick={() => {
                    setTutorial(false);
                  }}
                  type="button"
                  className="button-green text-gray-200"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
    <Transition
      show={help}
      enter="transition-opacity delay-200 duration-200"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
      as="div"
    >
      <Dialog
        onClose={() => {
          setHelp(false);
        }}
        className="fixed z-[999999] inset-0 overflow-y-auto"
      >
        <div className="flex items-center justify-center min-h-screen">
          <DialogBackdrop className="fixed inset-0  bg-black/30" />
          <div className="relative p-4 w-full max-w-4xl md:h-auto h-full">
            <div className="relative shadow-lg bg-[#36393f] ">
              <div className="flex justify-between items-center p-5 rounded-t bg-[#2b2d31]">
                <h3
                  className="text-xl font-medium text-white uppercase"
                  style={{
                    fontFamily:
                      "Ginto,system-ui,-apple-system,BlinkMacSystemFont,Helvetica Neue,Helvetica,Arial,sans-serif",
                  }}
                >
                  How to Retrieve your Package
                </h3>

                <button
                  onClick={() => {
                    setHelp(false);
                  }}
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-[#2f3136] hover:text-gray-200 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-white text-lg py-2 px-8">
                If you need help, kindly join our
                <Link
                  href="/discord"
                  className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold mx-1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Discord Server
                </Link>
              </p>
              <div className="overflow-y-auto h-[560px] ">
                <div className="py-6 px-8">
                  <h3 className="text-xl font-medium text-white mb-2">
                    1- Click on the &quot;User Settings&quot; icon.
                  </h3>
                  <Image
                    unoptimized={true}
                    src={`${basePath}/help/1.png`}
                    alt="User Settings gear in Discord"
                    width={500}
                    height={300}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />{" "}
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    2- Click on &quot;Data & Privacy&quot;.
                  </h3>
                  <Image
                    unoptimized={true}
                    src={`${basePath}/help/2.png`}
                    alt="Data & Privacy in Discord settings"
                    width={500}
                    height={300}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />{" "}
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    3- Scroll down to the end then click on &quot;Request Data
                    &quot; to request your data.
                  </h3>
                  <Image
                    unoptimized={true}
                    src={`${basePath}/help/3.png`}
                    alt="Request Data button"
                    width={500}
                    height={300}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    4- Include Account, select any other categories you want, then submit the request.
                  </h3>
                  <Image
                    unoptimized={true}
                    src={`${basePath}/help/4.png`}
                    alt="Data categories in the request dialog"
                    width={500}
                    height={300}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    5- Download the ZIP using the link in the email Discord sends you.
                  </h3>
                  <Image
                    unoptimized={true}
                    src={`${basePath}/help/5.png`}
                    alt="Discord data export email"
                    width={500}
                    height={30}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />{" "}
                  <Image
                    unoptimized={true}
                    alt="Download link in the Discord data export email"
                    width={500}
                    height={300}
                    src={`${basePath}/help/6.png`}
                    style={{
                      maxWidth: "100%",
                      height: "auto"
                    }} />
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    6- Drop the ZIP into the import area or use Choose a file.
                  </h3>
                  <video controls preload="none" className="max-w-full">
                    <source
                      src={`${basePath}/help/1.mp4`}
                      type="video/mp4"
                    />
                    Your browser does not support embedded videos
                  </video>{" "}
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    Use Cancel import while the file is loading.
                  </h3>
                  <video controls preload="none" className="max-w-full">
                    <source
                      src={`${basePath}/help/2.mp4`}
                      type="video/mp4"
                    />
                    Your browser does not support embedded videos.
                  </video>
                  <h3 className="text-xl font-medium text-white mb-2 mt-4">
                    Use More options to choose what data to display.
                  </h3>
                  <video controls preload="none" className="max-w-full">
                    <source
                      src={`${basePath}/help/3.mp4`}
                      type="video/mp4"
                    />
                    Your browser does not support embedded videos
                  </video>
                </div>
              </div>

              <div className="flex items-center p-6 space-x-2 rounded-b bg-[#2b2d31]">
                <button
                  onClick={() => {
                    setHelp(false);
                  }}
                  type="button"
                  className="button-green text-gray-200"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
    <Transition
      show={info}
      enter="transition-opacity delay-200 duration-200"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
      as="div"
    >
      <Dialog
        onClose={() => {
          setInfo(false);
        }}
        className="fixed z-[999999] inset-0 overflow-y-auto"
      >
        <div className="flex items-center justify-center min-h-screen">
          <DialogBackdrop className="fixed inset-0  bg-black/30" />
          <div className="relative p-4 w-full max-w-4xl md:h-auto h-full">
            <div className="relative shadow-lg bg-[#36393f] ">
              <div className="flex justify-between items-center p-5 rounded-t bg-[#2b2d31]">
                <h3
                  className="text-xl font-medium text-white uppercase"
                  style={{
                    fontFamily:
                      "Ginto,system-ui,-apple-system,BlinkMacSystemFont,Helvetica Neue,Helvetica,Arial,sans-serif",
                  }}
                >
                  About
                </h3>
                <button
                  onClick={() => {
                    setInfo(false);
                  }}
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-[#2f3136] hover:text-gray-200 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>

              <div className="overflow-y-auto h-[340px]">
                <div className="py-4 px-2 lg:py-6 lg:px-8 md:py-6 md:px-8 sm:py-6 sm:px-8 text-white font-bold text-lg">
                  <u className="mr-1">
                    <a
                      className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                      href={process.env.NEXT_PUBLIC_DOMAIN + "/privacy"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      PRIVACY
                    </a>
                  </u>
                  |
                  <u className="ml-1">
                    <a
                      className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                      href={process.env.NEXT_PUBLIC_DOMAIN + "/discord"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      DISCORD
                    </a>
                  </u>
                  <br />
                  Discord Package Explorer and Viewer is a new tool made by{" "}
                  <a
                    className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                    href="https://github.com/peterhanania"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Peter
                  </a>{" "}
                  with the help of{" "}
                  <a
                    className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                    href="https://github.com/Androz2091"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Androz2091
                  </a>
                  &apos;s{" "}
                  <a
                    className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                    href="https://ddpe.androz2091.fr"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Package Explorer
                  </a>
                  . I got inspired by the idea and decided to work on a more
                  customizable one as a side project. This project is 100%
                  free and will always remain free. My main goal is to
                  visualize the data used by Discord in a more user friendly
                  way.
                  <br />
                  <br />
                  This project does not store any information, and does not
                  have any third party services other than Google Analytics.
                  <br />
                  <br />
                  This website is also deployed on{" "}
                  <a
                    className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                    href="https://github.com/peterhanania/Discord-Package/deployments/activity_log?environment=github-pages"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Github Pages
                  </a>{" "}
                  from the{" "}
                  <a
                    className="hover:transition-all duration-200 text-blue-400 hover:text-blue-600 font-bold"
                    href="https://github.com/peterhanania/discord-package"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Original Repository
                  </a>
                  <br />
                  <br />
                  Feel free to Contribute to this project!
                  <div className="mt-4 mb-2">Our Contributors!</div>
                  <a href="https://github.com/peterhanania/discord-package/graphs/contributors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://contrib.rocks/image?repo=peterhanania/discord-package"
                      alt="Contributors"
                    />
                  </a>
                </div>
              </div>

              <div className="flex items-center p-6 space-x-2 rounded-b bg-[#2b2d31]">
                <button
                  onClick={() => {
                    setInfo(false);
                  }}
                  type="button"
                  className="button-green text-gray-200"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
    <SettingsDialog open={settings} onClose={() => setSettings(false)} showDebug />
    <header className="home-header">
      <div className="home-container flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 sm:py-4">
        <Link href="/" className="home-brand">
          <span className="home-mark"><IconPackage size={21} aria-hidden="true" /></span>
          Discord Package
        </Link>
        <nav aria-label="Explorer controls" className="home-header-nav flex flex-wrap items-center gap-2">
          <div className="home-header-links flex flex-wrap gap-0.5">
            <button type="button" className="home-nav-action" onClick={() => setHelp(true)}>Help</button>
            <button type="button" className="home-nav-action" onClick={() => setTutorial(true)}>Tutorials</button>
            <button type="button" className="home-nav-action" onClick={() => setInfo(true)}>About</button>
          </div>
          <button type="button" className="dashboard-action home-header-settings" onClick={() => setSettings(true)}>
            <IconSettings size={18} aria-hidden="true" />
            Settings
          </button>
        </nav>
      </div>
    </header>
  </>);
}
