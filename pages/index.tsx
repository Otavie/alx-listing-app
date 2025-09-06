import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div>
      <Head>
        <title>ALX Listing App</title>
      </Head>

      <h1 className="text-3xl font-bold mb-4">Featured Listing</h1>

      <Card
        title="Beautiful Beach House"
        image="/assets/images/hero.png"
        description="A lovely apartment in the city center."
      />

      <div className="mt-4">
        <Button label="Book Now" onClick={() => alert("Booking...")} />
      </div>
    </div>
  );
}
