import Link from 'next/link';
import { notFound } from 'next/navigation';
import ApplyButton from '@/components/ApplyButton';
import BlobBackground from '@/components/BlobBackground';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { roleBySlug, roles } from '@/lib/careers';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const role = roleBySlug(slug);
  return pageMetadata({ path: `/careers/${slug}`, title: `${role.title} · Careers | Aventera Media`, description: role.summary });
}

function List({ title, items }) {
  return (
    <div className="border-t border-paper/10 py-10">
      <h2 className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{title}</h2>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-paper/70">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-redBright" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function RolePage({ params }) {
  const { slug } = await params;
  const role = roleBySlug(slug);
  if (!role) notFound();
  const others = roles.filter((r) => r.slug !== slug);
  const path = `/careers/${slug}`;

  return (
    <main>
      <JsonLd data={pageSchema({ path, name: role.title, type: 'WebPage', parent: { name: 'Careers', path: '/careers' } })} />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-14 pt-12 md:pb-20 md:pt-16">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-10">
          <Link href="/careers" className="text-sm text-paper/60 transition-colors hover:text-paper">
            ← Back to all open roles
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-redBright">{role.team}</p>
          <h1 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-6xl">
            {role.title}
          </h1>
          <p className="mt-5 font-sub text-lg leading-relaxed tracking-normal text-paper/70">{role.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {role.tools.map((t) => (
              <li key={t} className="rounded-lg border border-paper/15 px-3 py-1 text-sm text-paper/70">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ApplyButton role={role} />
          </div>
        </div>
      </section>

      <section className="bg-black pb-20 md:pb-28">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className="py-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-paper/50">Role overview</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-paper/75">{role.overview}</p>
          </div>
          <List title="What you’ll do" items={role.tasks} />
          <List title="What we’re looking for" items={role.requirements} />

          <div className="rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-8 text-center md:p-10">
            <h2 className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">Think you’d be a good fit?</h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-paper/60">
              {role.applyUrl
                ? 'Send us your portfolio and tell us a little about yourself.'
                : 'Applications for this role open soon. Check back shortly.'}
            </p>
            <div className="mt-6">
              <ApplyButton role={role} />
            </div>
          </div>

          {others.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">Other open roles</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {others.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/careers/${r.slug}`} className="block rounded-2xl border border-paper/10 p-6 hover:border-paper/25">
                      <span className="text-xs font-semibold uppercase tracking-widest text-redBright">{r.team}</span>
                      <span className="mt-2 block text-lg text-paper">{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
