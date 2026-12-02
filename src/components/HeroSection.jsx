const authorImage =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"

function HeroSection() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-2xl bg-paper px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.45fr_0.8fr_1fr] lg:gap-8 lg:px-10 lg:py-16">
        <div className="text-right">
          <h1 className="text-4xl leading-[1.2] font-bold text-ink sm:text-[3.25rem] sm:leading-[1.18]">
            Stay
            <br />
            Informed,
            <br />
            Stay Inspired
          </h1>
          <p className="mt-8 text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
            <span className="block">Discover a World of Knowledge at Your</span>
            <span className="block">
              Fingertips. Your Daily Dose of Inspiration
            </span>
            <span className="block">and Information.</span>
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
