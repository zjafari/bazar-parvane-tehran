import { Suspense } from "react";
import LoginClient from "./LoginClient";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <p className="mx-auto w-full max-w-md px-4 py-12 text-center text-sm text-gray-500">
          در حال بارگذاری...
        </p>
      }
    >
      <LoginClient />
    </Suspense>
  );
}
