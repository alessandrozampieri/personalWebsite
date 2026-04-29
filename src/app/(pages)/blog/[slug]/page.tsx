interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="space-y-8">
      <h1 className="text-5xl font-extrabold text-zinc-900">{slug}</h1>
      <article className="prose prose-zinc max-w-2xl">
        <p className="text-lg text-zinc-600 leading-relaxed">
          Contenuto del blog post...
        </p>
      </article>
    </div>
  );
}
