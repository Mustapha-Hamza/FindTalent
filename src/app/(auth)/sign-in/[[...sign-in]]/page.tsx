import { SignIn } from "@clerk/nextjs";
import Container from "@/components/ui/Container";
export default function SignInPage() {
  return (
    <Container className="my-16 justify-center flex">
      <SignIn />
    </Container>
  );
}
