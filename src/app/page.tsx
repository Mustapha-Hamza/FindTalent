import Hero from "@/components/sections/Hero";
import { Button } from "@/components/ui/button";
import { getJob } from "@/lib/actions/jobActions";
import JobFeed from "@/components/sections/JobFeed";
import Container from "@/components/ui/Container";

export default async function Home() {
  const jobs = await getJob();
  console.log("Jobs", jobs);
  return (
    <div>
      <Hero />
      <section>
        <Container>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-6">Latest Opportunity</h2>
          </div>
          <JobFeed />
        </Container>
      </section>
    </div>
  );
}
