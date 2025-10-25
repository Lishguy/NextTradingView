import Image from "next/image";
import { Button } from "@/components/ui/button";
import CryptoChart from "@/components/crypto-chart";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Crypto Live Chart
        </h1>
      </div>
      <CryptoChart />
    </main>
  );
}
