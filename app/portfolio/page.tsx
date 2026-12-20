import PortfolioView from "@/components/PortfolioView";
import { getPublishedProjects } from "@/lib/portfolio";

// Rafraîchi instantanément après une modification dans l'admin (revalidatePath),
// et au plus toutes les 5 minutes sinon.
export const revalidate = 300;

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();
  return <PortfolioView projects={projects} />;
}
