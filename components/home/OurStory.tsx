export default function OurStory() {
  return (
    <article className="relative z-20 mx-5 max-w-[36rem] py-16 text-white sm:ml-[7%] sm:mr-8 sm:py-24">
      <div aria-hidden className="absolute -inset-x-12 inset-y-0 -z-10 bg-black/85 blur-2xl" />
      <h2 className="mb-6 text-4xl font-black tracking-tight sm:text-5xl">
        Our Story<span className="text-red-500">.</span>
      </h2>
      <div className="space-y-5 text-[15px] leading-7 text-neutral-200 sm:text-base sm:leading-7">
        <p>At <strong className="text-white">Mayhem Labo</strong>, every collectible begins as a spark of an idea and leaves our workbench as a piece built to stand out on your shelf. Whether we are bringing a custom order to life or releasing a design from our own original lineup, we refuse to cut corners.</p>
        <p>Every figure starts inside the screen, where we carefully sculpt the 3D model from scratch or buy the asset and add details specially for you to lock in sharp geometry and character. Once the digital blueprint is ready, we send it to the printers—layer by layer turning raw concept into solid form.</p>
        <p>After printing, the real slow work begins: every piece is cleaned, sanded, and finished by hand, with intricate details added carefully so no two creations ever feel mass produced.</p>
        <p>We’re a lab built for people who care about how things are made. Digital precision, physical craft, and a little controlled chaos in every box.</p>
      </div>
    </article>
  )
}
