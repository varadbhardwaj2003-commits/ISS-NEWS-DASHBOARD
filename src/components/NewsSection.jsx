import { SkeletonNewsCard } from './SkeletonLoaders';

export default function NewsSection({
  articles,
  totalPages,
  page,
  setPage,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  loading,
  theme,
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">📰</span>
          <h2 className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Space News
          </h2>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <svg className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="news-search"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Search articles..."
              className={`w-full sm:w-48 pl-9 pr-3 py-2 rounded-lg text-sm outline-none transition-all
                ${theme === 'dark'
                  ? 'bg-white/[0.05] text-gray-200 placeholder-gray-500 border border-white/10 focus:border-[#00d4ff]/40'
                  : 'bg-black/[0.03] text-gray-700 placeholder-gray-400 border border-black/10 focus:border-indigo-400'
                }`}
            />
          </div>
          <select
            id="news-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`px-3 py-2 rounded-lg text-sm outline-none cursor-pointer transition-all
              ${theme === 'dark'
                ? 'bg-white/[0.05] text-gray-300 border border-white/10'
                : 'bg-black/[0.03] text-gray-600 border border-black/10'
              }`}
          >
            <option value="date">Sort by Date</option>
            <option value="source">Sort by Source</option>
          </select>
        </div>
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => <SkeletonNewsCard key={i} />)}
        </div>
      ) : articles.length === 0 ? (
        <div className={`text-center py-12 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium">No articles found</p>
          <p className="text-sm mt-1">Try a different search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {articles.map((article, idx) => (
            <ArticleCard key={idx} article={article} theme={theme} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-5">
          <button
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Prev
          </button>
          <span className={`text-sm font-mono px-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {page + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
            disabled={page >= totalPages - 1}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

function ArticleCard({ article, theme }) {
  const date = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
      })
    : 'Unknown date';

  return (
    <div className={`news-card rounded-2xl overflow-hidden flex flex-col transition-all
      ${theme === 'dark'
        ? 'bg-white/[0.04] border border-white/[0.06] hover:border-[#00d4ff]/20'
        : 'bg-white/60 border border-black/[0.06] hover:border-indigo-300'
      }`}>
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={article.urlToImage || 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400'}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400';
          }}
        />
        <div className="absolute top-2 left-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full
            ${theme === 'dark'
              ? 'bg-black/60 text-[#00d4ff] border border-[#00d4ff]/20'
              : 'bg-white/80 text-indigo-600 border border-indigo-200'
            }`}>
            {article.source?.name || 'Unknown'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className={`text-sm font-semibold leading-tight mb-2 line-clamp-2
          ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {article.title}
        </h3>

        <div className={`flex items-center gap-2 text-[10px] mb-2
          ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          {article.author && (
            <>
              <span className="truncate max-w-[100px]">✍️ {article.author}</span>
              <span>•</span>
            </>
          )}
          <span>📅 {date}</span>
        </div>

        <p className={`text-xs leading-relaxed mb-3 line-clamp-3 flex-1
          ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          {article.description || 'No description available.'}
        </p>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-center text-xs py-2 mt-auto rounded-lg inline-block"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
