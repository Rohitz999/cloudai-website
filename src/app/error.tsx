"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="wrap py-20"><h1 className="mb-4 text-3xl">This page could not load</h1><button className="btn bg-blue-600 text-white" onClick={reset}>Try again</button></div>;
}
