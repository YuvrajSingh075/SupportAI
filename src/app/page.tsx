'use client'
import HomeClient from "@/components/HomeClient";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data, status } = useSession()

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-black" />
      </div>
    );
  }

  return (
    <>
      <HomeClient email={data?.user?.email!} />
    </>
  );
}
