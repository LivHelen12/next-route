import { posts } from "@/app/_mock/users";
import Link from "next/link";

export default async function PostPage({
  params
}: {
  params: Promise<{ postId: string }>
}) {
  const { postId } = await params;
  const convertedPostId = Number(postId);
  const post = posts.find((p) => p.id === convertedPostId);

  if (!post) {
    return (
      <div className="bg-gray-100 min-h-screen py-12">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h1 className="text-xl font-semibold text-gray-900">
              Post não encontrado
            </h1>

            <Link
              href="/"
              className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
            >
              ← Voltar para o feed
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="mx-auto max-w-2xl px-4">
        <article className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
          <header className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              {post.title}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              {post.author} · {post.createdAt}
            </p>
          </header>

          <div className="space-y-4 text-gray-800 leading-relaxed">
            <p>{post.description}</p>
          </div>

          <footer className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              ❤️ <span>{24}</span>
            </div>

            <Link
              href="/"
              className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
            >
              Voltar
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
};