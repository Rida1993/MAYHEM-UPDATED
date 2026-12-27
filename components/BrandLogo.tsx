import { useId } from "react"

// The header and footer use the dragon. The hero uses just the lettering.
export default function BrandLogo({ wordmarkOnly = false }: { wordmarkOnly?: boolean }) {
  const id = useId()

  return (
    <svg
      role="img"
      aria-label="Mayhem Labo"
      viewBox={wordmarkOnly ? "116 639 980 95" : "128 19 957 563"}
      className="block w-full h-auto overflow-hidden"
    >
      <defs>
        {/* Use the white paper as transparency and lift the reds on dark surfaces. */}
        <filter id={`${id}-red`} colorInterpolationFilters="sRGB">
          <feColorMatrix values="1.9 -1.9 0 0 -0.05
                                 0.43 -0.43 0 0 -0.07
                                 0.4 -0.4 0 0 -0.04
                                 0 -1.15 0 0 1.15" />
        </filter>
        <filter id={`${id}-white`} colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 1
                                  0 0 0 0 1
                                  0 0 0 0 1
                                  0 -1 0 0 1" />
        </filter>
      </defs>
      <image href="/mayhem-labo.png" width="1188" height="817" filter={`url(#${id}-${wordmarkOnly ? "white" : "red"})`} />
    </svg>
  )
}
