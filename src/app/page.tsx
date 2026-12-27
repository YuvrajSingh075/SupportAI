'use client'
import HomeClient from "@/components/HomeClient";
import { useSession } from "next-auth/react";

export default function Home() {
  const {data, status} = useSession()

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  return (
    <>
      <HomeClient email={data?.user?.email!}/>
    </>
  );
}
