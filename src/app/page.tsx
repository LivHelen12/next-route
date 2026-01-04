import Link from "next/link";
import { posts } from "./_mock/users";

type Sort = 'recent' | 'old';

export default async function Home({
  searchParams
}: {
  searchParams: Promise<{ sort?: Sort }>
}) {
  const { sort } = await searchParams;

  const sortedPosts = posts.sort((a, b) => {
    if (sort === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
  });

  return (
    <section className="bg-gray-100 -mx-6 px-6 py-8 rounded-xl">
      <div className="mb-8 inline-flex rounded-full bg-white p-1 shadow-sm">
        <Link
          href="/?sort=recent"
          className={`
      px-4 py-2 text-sm font-medium rounded-full transition
      ${sort === "recent"
              ? "bg-emerald-500 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
            }
    `}
        >
          Mais recentes
        </Link>

        <Link
          href="/?sort=old"
          className={`
      px-4 py-2 text-sm font-medium rounded-full transition
      ${sort === "old"
              ? "bg-emerald-500 text-white shadow"
              : "text-gray-600 hover:text-gray-900"
            }
    `}
        >
          Mais antigos
        </Link>
      </div>

      <ul className="space-y-6">
        {sortedPosts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`} className="block group">
              <article className="relative rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                <header className="mb-3">
                  <h2 className="text-xl font-semibold tracking-tight text-gray-900 group-hover:underline">
                    {post.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {post.author} · {post.createdAt}
                  </p>
                </header>

                <p className="text-gray-700 leading-relaxed">
                  {post.description}
                </p>

                <footer className="mt-4 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    ❤️ <span>{12}</span>
                  </div>

                  <span className="text-emerald-600 font-medium group-hover:text-emerald-700">
                    Ler mais →
                  </span>
                </footer>
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
