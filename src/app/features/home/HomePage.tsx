import type { AppRoute } from '../../core/models/domain.models';
import { HeroSection } from './HeroSection';
import { HomeHighlights } from './HomeHighlights';

interface HomePageProps {
  onNavigate: (route: AppRoute, scrollTargetId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection
        onNavigate={(next) => onNavigate(next)}
        onOpenShowreel={() => onNavigate('nosotros', 'videos')}
      />
      <HomeHighlights onNavigate={(next) => onNavigate(next)} />
    </>
  );
}
