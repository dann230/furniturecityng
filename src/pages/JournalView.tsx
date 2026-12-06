import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { MediaImage } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';

interface JournalViewProps {
  navigate: (next: RoutePath) => void;
}

export function JournalView({ navigate }: JournalViewProps) {
  return (
    <div>
      <Reveal>
        <div className="px-[5%] pt-12 pb-8">
          <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
            Notes from Furniture City
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3">
            The journal.
          </h1>
          <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md leading-relaxed">
            On spaces, honest timber, and the quiet rituals that turn a house into a residence.
          </p>
        </div>
      </Reveal>

      <div className="px-[5%] pb-16 grid grid-cols-1 md:grid-cols-3 gap-7">
        {JOURNAL_ARTICLES.map((article) => (
          <Reveal key={article.id}>
            <button
              type="button"
              onClick={() => navigate({ page: 'article', id: article.id })}
              className="group text-left flex flex-col w-full cursor-pointer"
            >
              <div className="w-full aspect-[4/3] bg-(--secondary) overflow-hidden">
                <MediaImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-(--muted-foreground) mt-4">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="font-display text-3xl font-medium mt-2 mb-3 text-(--foreground)">
                {article.title}
              </h2>

              <span className="w-fit inline-flex items-center gap-2.5 pb-1 border-b border-(--foreground) text-xs group-hover:text-(--primary) group-hover:border-(--primary) transition-colors">
                <span>Read the story</span>
                <ArrowRight size={14} />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

interface JournalArticleViewProps {
  articleId: string;
  navigate: (next: RoutePath) => void;
}

export function JournalArticleView({ articleId, navigate }: JournalArticleViewProps) {
  const article = JOURNAL_ARTICLES.find((a) => a.id === articleId);

  if (!article) {
    return (
      <div className="py-20 px-[5%] text-center">
        <h2 className="font-display text-3xl font-medium">This story wasn’t found.</h2>
        <button
          type="button"
          onClick={() => navigate({ page: 'journal' })}
          className="mt-5 px-5 py-2.5 border border-(--border) text-xs cursor-pointer"
        >
          Back to the journal
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="px-[5%] pt-10 pb-6">
        <div className="flex items-center gap-2 text-[11px] text-(--muted-foreground) mb-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'journal' })}
            className="hover:text-(--foreground) cursor-pointer"
          >
            The journal
          </button>
          <span>/</span>
          <span>{article.category}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-medium mb-3 max-w-2xl text-balance">
          {article.title}
        </h1>
        <p className="text-sm text-(--muted-foreground) max-w-xl leading-relaxed">
          {article.intro}
        </p>
      </div>

      <article className="max-w-3xl mx-auto px-[5%] pb-16 pt-4">
        <div className="aspect-[16/10] bg-(--secondary) overflow-hidden mb-8">
          <MediaImage src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-3xl font-medium mb-3">{section.title}</h2>
              <p className="text-[14px] text-(--muted-foreground) leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate({ page: 'journal' })}
          className="mt-10 inline-flex items-center gap-2 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) hover:border-(--primary) cursor-pointer"
        >
          Back to the journal
        </button>
      </article>
    </div>
  );
}
