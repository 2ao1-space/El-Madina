"use client";

import { Panel } from "@/types/header-types";

export type ActionsProps = {
  handlePanel: () => void;
  activePanel: Panel;
  title: string | React.ReactNode;
};
export function ActionBtn({ handlePanel, title }: ActionsProps) {
  return (
    <>
      <button
        className=" h-6 md:h-8 lg:h-10 flex justify-center items-center px-2 hover:bg-brand-soft focus:bg-brand-soft"
        onClick={handlePanel}
      >
        {title}
      </button>
    </>
  );
}
