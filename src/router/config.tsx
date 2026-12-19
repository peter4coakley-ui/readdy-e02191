import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Estimate from "../pages/estimate/page";
import Booking from "../pages/booking/page";
import FAQ from "../pages/faq/page";
import BookingConfirmation from "../pages/booking/confirmation/page";
import Blog from "../pages/blog/page";
import LandscapingCostGuide from "../pages/blog/landscaping-cost-guide-2026/page";
import LawnMowingCostCiceroNy from "../pages/blog/lawn-mowing-cost-cicero-ny/page";
import SpringCleanupCostCiceroNy from "../pages/blog/spring-cleanup-cost-cicero-ny/page";
import MulchInstallationCostCiceroNy from "../pages/blog/mulch-installation-cost-cicero-ny/page";
import FrontYardLandscapingIdeasCurbAppeal from "../pages/blog/front-yard-landscaping-ideas-curb-appeal/page";
import LawnCareCostCiceroNy from "../pages/blog/lawn-care-cost-cicero-ny/page";
import FallLawnCareChecklistCny from "../pages/blog/fall-lawn-care-checklist-cny/page";
import WhenToAerateAndOverseedLawnCentralNy from "../pages/blog/when-to-aerate-and-overseed-lawn-central-ny/page";
import CommonLawnWeedsCentralNy from "../pages/blog/common-lawn-weeds-central-ny/page";
import WhenToStopMowingLawnForWinterCentralNy from "../pages/blog/when-to-stop-mowing-lawn-for-winter-central-ny/page";
import HowMuchMulchDoINeed from "../pages/blog/how-much-mulch-do-i-need/page";
import SpringCleanupCentralNy from "../pages/blog/spring-cleanup-central-ny/page";
import HowOftenToMowLawnCentralNy from "../pages/blog/how-often-to-mow-lawn-central-ny/page";
import BrownLawnDeadOrDormantCentralNy from "../pages/blog/brown-lawn-dead-or-dormant-central-ny/page";
import WinterizeGardenBedsCentralNy from "../pages/blog/winterize-garden-beds-central-ny/page";
import LeafRemovalCentralNy from "../pages/blog/leaf-removal-central-ny/page";
import ChooseLawnCareCompanyCiceroNy from "../pages/blog/choose-lawn-care-company-cicero-ny/page";
import FallCleanupVsSpringCleanupCentralNy from "../pages/blog/fall-cleanup-vs-spring-cleanup-central-ny/page";
import WhenToStartMowingSpringCentralNy from "../pages/blog/when-to-start-mowing-spring-central-ny/page";
import BagOrMulchGrassClippingsCentralNy from "../pages/blog/bag-or-mulch-grass-clippings-central-ny/page";
import EdgingVsStringTrimmingCentralNy from "../pages/blog/edging-vs-string-trimming-central-ny/page";
import SeasonalCleanups from "../pages/services/seasonal-cleanups/page";
import LawnMowing from "../pages/services/lawn-mowing/page";
import MulchInstallation from "../pages/services/mulch-installation/page";
import LandscapingLiverpoolNy from "../pages/landscaping-liverpool-ny/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/estimate",
    element: <Estimate />,
  },
  {
    path: "/faq",
    element: <FAQ />,
  },
  {
    path: "/services/seasonal-cleanups",
    element: <SeasonalCleanups />,
  },
  {
    path: "/services/lawn-mowing",
    element: <LawnMowing />,
  },
  {
    path: "/services/mulch-installation",
    element: <MulchInstallation />,
  },
  {
    path: "/landscaping-liverpool-ny",
    element: <LandscapingLiverpoolNy />,
  },
  {
    path: "/booking",
    element: <Booking />,
  },
  {
    path: "/booking/confirmation",
    element: <BookingConfirmation />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/landscaping-cost-guide-2026",
    element: <LandscapingCostGuide />,
  },
  {
    path: "/blog/lawn-mowing-cost-cicero-ny",
    element: <LawnMowingCostCiceroNy />,
  },
  {
    path: "/blog/spring-cleanup-cost-cicero-ny",
    element: <SpringCleanupCostCiceroNy />,
  },
  {
    path: "/blog/mulch-installation-cost-cicero-ny",
    element: <MulchInstallationCostCiceroNy />,
  },
  {
    path: "/blog/front-yard-landscaping-ideas-curb-appeal",
    element: <FrontYardLandscapingIdeasCurbAppeal />,
  },
  {
    path: "/blog/lawn-care-cost-cicero-ny",
    element: <LawnCareCostCiceroNy />,
  },
  {
    path: "/blog/fall-lawn-care-checklist-cny",
    element: <FallLawnCareChecklistCny />,
  },
  {
    path: "/blog/when-to-aerate-and-overseed-lawn-central-ny",
    element: <WhenToAerateAndOverseedLawnCentralNy />,
  },
  {
    path: "/blog/common-lawn-weeds-central-ny",
    element: <CommonLawnWeedsCentralNy />,
  },
  {
    path: "/blog/when-to-stop-mowing-lawn-for-winter-central-ny",
    element: <WhenToStopMowingLawnForWinterCentralNy />,
  },
  {
    path: "/blog/how-much-mulch-do-i-need",
    element: <HowMuchMulchDoINeed />,
  },
  {
    path: "/blog/spring-cleanup-central-ny",
    element: <SpringCleanupCentralNy />,
  },
  {
    path: "/blog/how-often-to-mow-lawn-central-ny",
    element: <HowOftenToMowLawnCentralNy />,
  },
  {
    path: "/blog/brown-lawn-dead-or-dormant-central-ny",
    element: <BrownLawnDeadOrDormantCentralNy />,
  },
  {
    path: "/blog/winterize-garden-beds-central-ny",
    element: <WinterizeGardenBedsCentralNy />,
  },
  {
    path: "/blog/leaf-removal-central-ny",
    element: <LeafRemovalCentralNy />,
  },
  {
    path: "/blog/choose-lawn-care-company-cicero-ny",
    element: <ChooseLawnCareCompanyCiceroNy />,
  },
  {
    path: "/blog/fall-cleanup-vs-spring-cleanup-central-ny",
    element: <FallCleanupVsSpringCleanupCentralNy />,
  },
  {
    path: "/blog/when-to-start-mowing-spring-central-ny",
    element: <WhenToStartMowingSpringCentralNy />,
  },
  {
    path: "/blog/bag-or-mulch-grass-clippings-central-ny",
    element: <BagOrMulchGrassClippingsCentralNy />,
  },
  {
    path: "/blog/edging-vs-string-trimming-central-ny",
    element: <EdgingVsStringTrimmingCentralNy />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;