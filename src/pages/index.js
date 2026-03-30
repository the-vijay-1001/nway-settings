import { useRouter } from "next/router";
import { getLocalStorageData } from "../utills/getLocalStorageData";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const userData = getLocalStorageData();

    if (!userData?.token) {
      router.push("/login");
    } else {
      router.push("/dashboard");
    }
  }, [router]);

  return <div />;
}