import Container from "@/components/ui/Container";
import { getJobById } from "@/lib/actions/jobActions";
import JobDetailsHeader from "./_components/JobDetailsHeader";
import JobDescription from "./_components/JobDescription";

interface JobPageProps {
  params: Promise<{ id: string }>;
}

async function JobPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = await getJobById(id);

  return (
    <Container>
      <div>
        <JobDetailsHeader job={job} />
      </div>
      <section className="px-4 py-12 lg:px-4">
        <div>
          <JobDescription job={job} />
        </div>
      </section>
    </Container>
  );
}

export default JobPage;
