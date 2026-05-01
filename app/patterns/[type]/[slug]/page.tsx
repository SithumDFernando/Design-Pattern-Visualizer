// filepath: app/patterns/[type]/[slug]/page.tsx

import { notFound } from 'next/navigation';
import { PatternPage } from '@/components/PatternPage';
import { getPattern, patternSlugs } from '@/lib/patterns';

interface PageProps {
  params: Promise<{
    type: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return patternSlugs.map((slug) => {
    const pattern = getPattern(slug);
    return {
      type: pattern?.metadata.type || 'behavioral',
      slug,
    };
  });
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const pattern = getPattern(resolvedParams.slug);

  if (!pattern) {
    return {
      title: 'Pattern Not Found',
    };
  }

  return {
    title: `${pattern.metadata.name} - Design Patterns Visualizer`,
    description: pattern.metadata.intent,
  };
}

export default async function PatternDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const pattern = getPattern(resolvedParams.slug);

  if (!pattern) {
    notFound();
  }

  return <PatternPage pattern={pattern} />;
}