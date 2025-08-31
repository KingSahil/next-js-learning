import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main>
      <h1>Welcome to My Website</h1>
      <p>This is a simple Next.js application.</p>
      <Link href="/users">Go to Users Page</Link>
      <ProductCard />
    </main>
  );
}
