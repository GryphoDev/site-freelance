import Navbar from "@/components/Navbar/Navbar";
import styles from "./page.module.css";
import Banner from "@/components/Banner/Banner";
import About from "@/components/About/About";
import Offers from "@/components/Offers/Offers";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Offers></Offers>
      <About></About>
      <Contact></Contact>
    </>
  );
}
