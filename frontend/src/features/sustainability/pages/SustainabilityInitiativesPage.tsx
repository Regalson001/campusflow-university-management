
import { demoConservationProjects } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import InitiativeCard from "../components/InitiativeCard";

export default function SustainabilityInitiativesPage() {
  return (
    <div>
      <SustainabilityPageHeader
        title="Sustainability Initiatives"
        description="Coordinate campus-wide environmental improvement programmes and monitor their progress."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {demoConservationProjects.map((project) => (
          <InitiativeCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
