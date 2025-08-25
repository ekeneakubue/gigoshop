import Navbar from "@/components/navbar/page";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <div className="p-4 md:p-16">Home Page</div>      
    </div>
  );
}
