import { Link } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import companies from '../data/companies.json';
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import faqs from "../data/faq.json";

export default function LandingPage() {
  return (
    <main style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4rem 1rem" }}>
      
     {/* Title Section */}
<h1 style={{ 
    fontWeight: "800", 
    fontSize: "4rem", 
    textAlign: "center", 
    lineHeight: "1.2", 
    color: "#fff" // white color for visibility
}}>
  <span style={{ display: "block", fontSize: "4rem" }}>Find Your Dream Job</span>
  <span style={{ display: "block", fontSize: "2.5rem", marginTop: "0.5rem" }}>And Get </span>
</h1>


   <img
  src="/logo.png"
  alt="Hirrd Logo"
  style={{
    height: "4rem",
    display: "block",
    margin: "1rem auto",
    filter: "brightness(0) invert(1)", // makes logo white
  }}
/>


      {/* Subtitle */}
<p style={{ 
    fontSize: "1.5rem", 
    textAlign: "center", 
    color: "#E5E7EB", // light gray for visibility
    marginTop: "1.5rem", 
    maxWidth: "700px", 
    lineHeight: "1.6" 
}}>
  Explore thousands of job listings or find the perfect candidate
</p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", marginTop: "3rem", flexWrap: "wrap" }}>
        <Link to="/jobs">
          <Button
            style={{
              fontSize: "1.5rem",
              padding: "1.5rem 2.5rem",
              backgroundColor: "#1E40AF", // professional blue
              color: "#fff",
              fontWeight: "700",
              borderRadius: "1rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}
          >
            Find Jobs
          </Button>
        </Link>
        <Link to="/post-job">
          <Button
            style={{
              fontSize: "1.5rem",
              padding: "1.5rem 2.5rem",
              backgroundColor: "#047857", // professional green
              color: "#fff",
              fontWeight: "700",
              borderRadius: "1rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}
          >
            Post a Job
          </Button>
        </Link>
      </div>

      {/* Logos Carousel */}
      <Carousel plugins={[Autoplay({ delay: 2000 })]} style={{ width: "100%", padding: "2.5rem 0" }}>
        <CarouselContent style={{ display: "flex", gap: "3rem", alignItems: "center" }}>
          {companies.map(({ name, id, path }) => (
            <CarouselItem key={id} style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "240px", height: "140px", padding: 0 }}>
              <img src={path} alt={name} style={{ width: "210px", height: "120px", objectFit: "contain" }} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

       {/* Banner */}
      <div style={{ margin: "3rem 0", display: "flex", justifyContent: "center" }}>
        <img
          src="/banner.jpeg"
          alt="Banner"
          style={{ width: "70%", borderRadius: "1rem", boxShadow: "0 4px 15px rgba(0,0,0,0.25)", objectFit: "contain" }}
        />
      </div>

      {/* Job Seekers & Employers Sections */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", width: "100%", maxWidth: "1000px", padding: "0 1rem" }}>
        <div style={{ padding: "2rem", backgroundColor: "#E0F2FE", borderRadius: "1rem" }}>
          <h3 style={{ fontWeight: "800", fontSize: "2rem", color: "#1E3A8A", marginBottom: "1rem" }}>For Job Seekers</h3>
          <p style={{ fontSize: "1.1rem", color: "#1E40AF" }}>
            Search and apply for jobs, track applications, and more.
          </p>
        </div>
        <div style={{ padding: "2rem", backgroundColor: "#DCFCE7", borderRadius: "1rem" }}>
          <h3 style={{ fontWeight: "800", fontSize: "2rem", color: "#065F46", marginBottom: "1rem" }}>For Employers</h3>
          <p style={{ fontSize: "1.1rem", color: "#047857" }}>
            Post jobs, manage applications, and find the best candidates.
          </p>
        </div>
      </section>

      {/* FAQs Accordion */}
      <div style={{ width: "100%", maxWidth: "800px", marginTop: "3rem" }}>
        <Accordion type="multiple">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index + 1}`}
              style={{ backgroundColor: "#111", color: "#fff", borderRadius: "0.75rem", marginBottom: "1rem", overflow: "hidden" }}
            >
              <AccordionTrigger style={{ fontWeight: "700", fontSize: "1.25rem", textAlign: "left", padding: "1rem 1.5rem" }}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent style={{ fontSize: "1rem", color: "#ccc", textAlign: "left", padding: "1rem 1.5rem" }}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
