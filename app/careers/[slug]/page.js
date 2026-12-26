import Link from 'next/link';
import { notFound } from 'next/navigation';
import ApplyButton from '@/components/ApplyButton';
import Footer from '@/components/Footer';
import GlassCard from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { heading } from '@/components/ui';
import { careersPhoto, roleBySlug, roles } from '@/lib/careers';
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
    <div className="mb-14">
      <h2 className={heading}>{title}</h2>
      <ul className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
        {items.map((item) => (
          <li key={item} className="py-4 text-[17px] leading-relaxed text-paper/80">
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

      <PageHero
        back={{ href: '/careers', label: 'All open roles' }}
        title={role.title}
        intro={role.summary}
        actions={<ApplyButton role={role} />}
        photo={careersPhoto}
      >
        <GlassCard title={role.team}>
          <div className="p-6 md:p-8">
            <h2 className="text-sm text-paper/60">Role overview</h2>
            <p className="mt-3 text-lg leading-relaxed text-paper/90">{role.overview}</p>
            <ul aria-label="Tools" className="mt-6 flex flex-wrap gap-2">
              {role.tools.map((t) => (
                <li key={t} className="rounded-full border border-paper/20 px-4 py-1.5 text-sm text-paper/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>
      </PageHero>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <List title="What you’ll do" items={role.tasks} />
          <List title="What we’re looking for" items={role.requirements} />

          <div className="rounded-3xl border border-paper/15 p-8 text-center md:p-10">
            <h2 className="text-2xl font-heading font-semibold tracking-[-0.025em] text-paper">Think you’d be a good fit?</h2>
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
              <h2 className="text-2xl font-heading font-semibold tracking-[-0.025em] text-paper">Other open roles</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {others.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/careers/${r.slug}`} className="block rounded-2xl border border-paper/10 p-6 hover:border-paper/25">
                      <span className="text-sm text-paper/60">{r.team}</span>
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
