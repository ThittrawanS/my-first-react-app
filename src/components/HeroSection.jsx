export function HeroSection() {
  return (
    <section className="px-4 pb-0 sm:px-6 lg:px-8 lg:pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-5 rounded-t-2xl rounded-b-none bg-paper px-5 py-8 sm:px-8 lg:gap-8 lg:rounded-2xl lg:px-10 lg:py-16 lg:grid-cols-[1.45fr_0.8fr_1fr]">
        <div className="text-center lg:text-right">
          <h1 className="text-4xl leading-[1.15] font-bold text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.18]">
            <span className="lg:hidden">
              Stay Informed,
              <br />
              Stay Inspired
            </span>
            <span className="hidden lg:inline">
              Stay
              <br />
              Informed,
              <br />
              Stay Inspired
            </span>
          </h1>
          <p className="mt-6 text-base leading-7 text-stone lg:mt-8 lg:text-[15px] lg:leading-7">
            <span className="lg:hidden">
              Discover a World of Knowledge at Your Fingertips. Your Daily Dose
              of Inspiration and Information.
            </span>
            <span className="hidden lg:block">Discover a World of Knowledge at Your</span>
            <span className="hidden lg:block">
              Fingertips. Your Daily Dose of Inspiration
            </span>
            <span className="hidden lg:block">and Information.</span>
          </p>
        </div>

        <img
          src="/hero/author.jpg"
          alt="Thompson P. standing outdoors with a cat on his shoulder"
          className="h-[470px] w-full rounded-2xl object-cover object-[68%_center] lg:aspect-4/5 lg:h-auto"
        />

        <div className="text-left">
          <p className="text-xs tracking-wide text-stone">-Author</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">
            Thompson P.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            I am a pet enthusiast and freelance writer who specializes in
            animal behavior and care. With a deep love for cats, I enjoy
            sharing insights on feline companionship and wellness.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            When I&apos;m not writing, I spends time volunteering at my local
            animal shelter, helping cats find loving homes.
          </p>
        </div>
      </div>
    </section>
  )
}
