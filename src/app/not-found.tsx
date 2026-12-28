import Link from 'next/link';
import PageShell from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell lang="en" currentPath="/404/">
      <div className="py-16 text-center max-w-lg mx-auto space-y-6">
        <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5e6ad2]">
          404 • Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
          Chronological Route Not Found
        </h1>
        <p className="text-sm text-[#8a8f98] leading-relaxed">
          The page you are looking for may have moved or does not exist. Use our calculators below to compute your exact age or date intervals.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-4 py-2.5 rounded-[8px] bg-[#5e6ad2] hover:bg-[#828fff] text-white text-xs font-medium transition-colors"
          >
            Go to Age Calculator
          </Link>
          <Link
            href="/tools/"
            className="px-4 py-2.5 rounded-[8px] border border-[#23252a] bg-[#0f1011] hover:bg-[#141516] text-[#d0d6e0] text-xs font-medium transition-colors"
          >
            Browse All Tools
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
