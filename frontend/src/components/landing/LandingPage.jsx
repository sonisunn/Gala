import HeroSection from "./HeroSection.jsx";
import HowItWorks from "./HowItWorks.jsx";
import ItineraryPreview from "./ItineraryPreview.jsx";
import Categories from "./Categories.jsx";
import Footer from "./Footer.jsx";
import ResultsPanel from "./ResultsPanel.jsx";

export default function LandingPage({
  onSubmit,
  loading,
  result,
  error,
  activePlan,
  onReset,
  userLocation,
  locationError,
  locationLoading,
  onRefreshLocation,
}) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPlanner = () => scrollTo("planner");
  const scrollToPreview = () => scrollTo("preview");

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        onSubmit={onSubmit}
        loading={loading}
        onExploreClick={scrollToPreview}
        userLocation={userLocation}
        locationError={locationError}
        locationLoading={locationLoading}
        onRefreshLocation={onRefreshLocation}
      />
      <ResultsPanel
        result={result}
        error={error}
        loading={loading}
        activePlan={activePlan}
        onReset={onReset}
        userLocation={userLocation}
      />
      <HowItWorks />
      <ItineraryPreview />
      <Categories />
      <Footer onPlanClick={scrollToPlanner} />
    </div>
  );
}
