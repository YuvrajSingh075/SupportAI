'use client'
import DashboardClient from "@/components/DashboardClient";
import { useSession } from "next-auth/react";

export default function Home() {
  const {data, status} = useSession()

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  return (
    <>
      <DashboardClient ownerId={data?.user?.id!}/>
    </>
  );
}
