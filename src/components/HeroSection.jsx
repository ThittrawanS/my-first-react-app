const authorImage =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"

function HeroSection() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-2xl bg-paper px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.15fr_0.85fr_1fr] lg:gap-10 lg:px-12 lg:py-14">
        <div>
          <h1 className="font-['Source_Serif_4',Georgia,serif] text-4xl leading-tight font-semibold text-ink sm:text-5xl">
            Stay Informed,
            <br />
            Stay Inspired
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose
            of Inspiration and Information.
          </p>
        </div>

        <img
          src={authorImage}
          alt="Thompson P. standing outdoors with a cat on his shoulder"
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />

        <div>
          <p className="text-xs tracking-wide text-muted">-Author</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">
            Thompson P.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            I am a pet enthusiast and freelance writer who specializes in
            animal behavior and care. With a deep love for cats, I enjoy
            sharing insights on feline companionship and wellness.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            When I&apos;m not writing, I spends time volunteering at my local
            animal shelter, helping cats find loving homes.
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
