import React from "react";
import {
  Bars3CenterLeftIcon,
  ChartBarIcon,
  ClockIcon,
  DocumentTextIcon,
  LanguageIcon,
  PresentationChartLineIcon,
} from "@heroicons/react/24/outline";

function Description() {
  return (
    <section className="relative max-w-screen-xl w-full mx-auto flex flex-col gap-5 text-stone-800 tracking-tight px-5 py-20">
      <span className="text-center font-semibold text-lg text-purple-800">
        EVERYTHING YOU NEED
      </span>
      <h2 className="text-center font-bold text-4xl">
        What are the features of Persian TTS ?
      </h2>
      {/* Items */}
      <div className="grid grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-5 md:gap-10 pt-10">
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <ChartBarIcon className="h-8 w-8" /> {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">Real AI Voice</p>
          <p className="text-center text-stone-600 text-lg">
            Built on deep learning and AI breakthrough research to generate
            sounds that are extremely close to the quality of real human voices.
          </p>
        </div>
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <Bars3CenterLeftIcon className="h-8 w-8" /> {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">
            Easily Convert Text to Audio
          </p>
          <p className="text-center text-stone-600 text-lg">
            Copy-paste an existing script or type in the text for your script on
            text editor. Choose an AI voice of your choice from Luvvoice's
            library of voices.
          </p>
        </div>
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <DocumentTextIcon className="h-8 w-8" /> {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">
            Document to Voice
          </p>
          <p className="text-center text-stone-600 text-lg">
            Support common formats like PDF and TXT. Upload documents with
            hundreds of thousands of characters and convert them to AI voice.
          </p>
        </div>
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <PresentationChartLineIcon className="h-8 w-8" />{" "}
            {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">
            Increased Productivity
          </p>
          <p className="text-center text-stone-600 text-lg">
            Convert text to audio, allowing users to multitask and absorb
            information on the go.
          </p>
        </div>
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <ClockIcon className="h-8 w-8" /> {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">Time Efficiency</p>
          <p className="text-center text-stone-600 text-lg">
            Quickly convert lengthy documents into audio format for easier
            consumption.
          </p>
        </div>
        <div className="flex flex-col gap-5 items-center">
          <div className="text-purple-800 p-3 rounded-full bg-purple-200">
            <LanguageIcon className="h-8 w-8" /> {/* Fixed icon size */}
          </div>
          <p className="font-semibold text-center text-2xl">
            Language Learning Aid
          </p>
          <p className="text-center text-stone-600 text-lg">
            Support language learners with accurate pronunciation and intonation
            for better comprehension.
          </p>
        </div>
      </div>
      <div
        className="absolute -top-10 right-10 -z-10 w-56 h-56 md:block hidden"
        style={{
          borderRadius: "33% 67% 29% 71% / 51% 45% 55% 49% ",
          background:
            "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
        }}
      ></div>
    </section>
  );
}

export default Description;
