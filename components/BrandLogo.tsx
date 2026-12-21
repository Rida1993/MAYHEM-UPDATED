import { useId } from "react"

// The header pairs the dragon with the original lettering. The hero uses just the lettering.
export default function BrandLogo({ wordmarkOnly = false }: { wordmarkOnly?: boolean }) {
  const id = useId()

  return (
    <svg
      role="img"
      aria-label="Mayhem Labo"
      viewBox={wordmarkOnly ? "0 0 980 95" : "0 0 360 59"}
      className="block w-full h-auto"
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
      {!wordmarkOnly && (
        <svg viewBox="128 19 957 563" width="100" height="59" overflow="hidden">
          <image href="/mayhem-labo.png" width="1188" height="817" filter={`url(#${id}-red)`} />
        </svg>
      )}
      <svg
        viewBox="116 639 980 95"
        x={wordmarkOnly ? 0 : 114}
        y={wordmarkOnly ? 0 : 18}
        width={wordmarkOnly ? 980 : 246}
        height={wordmarkOnly ? 95 : 24}
        overflow="hidden"
      >
        <image href="/mayhem-labo.png" width="1188" height="817" filter={`url(#${id}-white)`} />
      </svg>
    </svg>
  )
}
