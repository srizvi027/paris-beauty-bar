import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col items-center justify-center text-center">
      <p className="label">404</p>
      <h1 className="display mt-4 text-5xl sm:text-7xl">PAGE NOT <span className="italic metal-text">FOUND.</span></h1>
      <Link href="/shop" className="btn btn-primary mt-10">Back to the shop</Link>
    </div>
  );
}
