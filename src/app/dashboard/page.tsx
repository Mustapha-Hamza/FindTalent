import React from "react";
import Container from "@/components/ui/Container";
import DashboardUserJobList from "./_components/DashboardUserJobList";

function Dashbaord() {
  return (
    <Container className="py-12">
      <DashboardUserJobList />
    </Container>
  );
}

export default Dashbaord;
