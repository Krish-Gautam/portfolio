"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { sampleOutput, samples } from "@/lib/samples";
import { TabList, useTabs } from "./Tabs";

const pattern = /("[^"]*"|#include|<\w+>|\b(?:int|for|in|public|class|static|void|new|String|print)\b)/;

const highlight = (line: string) =>
  line.split(pattern).map((part, i) => (
    <span key={i} className={i % 2 === 0 ? "text-muted" : /^["<]/.test(part) ? "text-(--accent)" : "text-text"}>
      {part}
    </span>
  ));

export function CodeDemo() {
  const [index, setIndex] = useState(0);
  const [ran, setRan] = useState(false);
  const { id, panel } = useTabs(index);
  const { name, file, code } = samples[index];

  return (
    <div className="shrink-0">
      <div className="flex items-center justify-between border-b border-line pr-3 pl-1 sm:pl-4">
        <TabList
          id={id}
          label="Language"
          names={samples.map((s) => s.name)}
          index={index}
          onPick={(i) => {
            setIndex(i);
            setRan(false);
          }}
        />
        <motion.button
          type="button"
          onClick={() => setRan(true)}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
          className="my-2 flex h-10 items-center gap-2 rounded-sm bg-(--accent) px-4 font-medium text-bg transition-[filter] hover:brightness-110 active:brightness-90"
        >
          <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
            <path d="M1 0v10l8-5z" fill="currentColor" />
          </svg>
          Run
        </motion.button>
      </div>
      <div {...panel}>
        <pre
          tabIndex={0}
          aria-label={file}
          className="h-[196px] overflow-auto py-3.5 font-mono text-[13px] leading-6 -outline-offset-2 sm:text-sm sm:leading-6"
        >
          <code>
            {code.split("\n").map((line, i) => (
              <span key={i} className="block pr-6">
                <span aria-hidden="true" className="mr-5 inline-block w-10 text-right text-dim select-none">
                  {i + 1}
                </span>
                {highlight(line)}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
        <div role="status" className="flex min-h-[76px] flex-col justify-center border-t border-line bg-bg px-5 py-3 sm:px-8">
          {ran ? (
            <motion.div key={name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
              <p className="text-sm text-muted">Sample output</p>
              <p className="font-mono text-sm">{sampleOutput}</p>
            </motion.div>
          ) : (
            <p className="text-sm text-muted">Press Run to see a saved result.</p>
          )}
        </div>
      </div>
    </div>
  );
}
