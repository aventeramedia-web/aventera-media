import PhotoTop from './PhotoTop';

// The top of a normal page. `actions` holds buttons; children become the card over the photo.
export default function PageHero({ title, intro, actions, children, ...top }) {
  return (
    <PhotoTop
      {...top}
      head={
        <>
          <h1 className="text-balance text-4xl font-heading font-semibold leading-[1.05] tracking-[-0.025em] text-paper md:text-6xl">
            {title}
            <span className="text-redBright">.</span>
          </h1>
          {intro && (
            <p className="mx-auto mt-5 max-w-2xl text-balance font-sub text-lg leading-relaxed tracking-normal text-paper/75">{intro}</p>
          )}
          {actions && <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{actions}</div>}
        </>
      }
    >
      {children}
    </PhotoTop>
  );
}
