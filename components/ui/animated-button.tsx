"use client"

import { cn } from "@/lib/utils"

interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  children: React.ReactNode
}

export function AnimatedButton({
  children,
  className,
  ...props
}: AnimatedButtonProps) {
  return (
    <button
      className={cn(
        // Translated the main button CSS
        "cursor-pointer group inline-flex items-center gap-3 rounded-full bg-[#7808d0] text-white font-semibold py-3 pr-6 pl-5 whitespace-nowrap overflow-hidden text-ellipsis leading-none transition-colors duration-300 hover:bg-black",
        className
      )}
      {...props}
    >
      <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#7808d0] transition-colors duration-300  group-hover:text-black ">
        
        {/* First Arrow (Moves out on hover) */}
        <svg
          viewBox="0 0 14 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[10px] transition-transform duration-300 ease-in-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]"
        >
          <path
            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
            fill="currentColor"
          ></path>
        </svg>

        {/* Second Arrow (Moves in on hover with a slight delay) */}
        <svg
          viewBox="0 0 14 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-[10px] -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-in-out delay-100 group-hover:translate-x-0 group-hover:translate-y-0"
        >
          <path
            d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
            fill="currentColor"
          ></path>
        </svg>

      </span>
      
      {children}
    </button>
  )
}