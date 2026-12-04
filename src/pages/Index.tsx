import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ServicesSection from "@/components/ServicesSection";
import ClientLogoStrip from "@/components/ClientLogoStrip";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import VideoTestimonials from "@/components/testimonials/VideoTestimonials";
import WorkCarousel from "@/components/home/WorkCarousel";
import Manifesto from "@/components/home/Manifesto";
import CampaignPreview from "@/components/home/CampaignPreview";
import ProcessSection from "@/components/home/ProcessSection";
import BlogCard from "@/components/blog/BlogCard";
import SpectrumHero from "@/components/home/SpectrumHero";
import { usePortfolioList } from "@/hooks/usePortfolio";
import { useBlogList } from "@/hooks/useBlog";
import { brand, faqs } from "@/data/brand";
import { FadeUp, SectionHeader, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Index = () => {
  const { data: portfolio } = usePortfolioList();
  const { data: posts } = useBlogList();

  return (
    <Layout hasHero>
      <SpectrumHero />
      <CampaignPreview />
      <ProcessSection />
      <ClientLogoStrip />
      <VideoTestimonials />
      <TestimonialsSection />
      <Manifesto />
      <ServicesSection />

      <section className="theme-cream overflow-hidden border-y border-border py-14 md:py-20">
        <div className="container">
          <SectionHeader className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker text-primary">Selected Work</p>
              <h2 className="display-type mt-5 max-w-4xl text-[clamp(2.75rem,6vw,6rem)]">Our Portfolio <span className="text-spectrum">of Success.</span></h2>
            </div>
            <Link to="/portfolio" className="btn-pill-outline shrink-0">View all work <ArrowRight className="h-4 w-4" /></Link>
          </SectionHeader>
        </div>
        {portfolio && portfolio.length > 0 ? <WorkCarousel projects={portfolio} /> : <p className="container text-muted-foreground">Loading client work…</p>}
      </section>


      <section className="py-14 md:py-20">
        <div className="container">
          <SectionHeader className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker text-accent">Hash Media Blog</p>
              <h2 className="display-type mt-5 text-[clamp(2.75rem,5.5vw,5.75rem)]">Stories of <span className="text-spectrum">Growth.</span></h2>
            </div>
            <Link to="/blog" className="btn-pill-outline shrink-0">All articles <ArrowRight className="h-4 w-4" /></Link>
          </SectionHeader>

          {posts && posts.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, 3).map((post, index) => <StaggerItem key={post.id} className="h-full"><BlogCard post={post} index={index} /></StaggerItem>)}
            </StaggerContainer>
          ) : <p className="text-muted-foreground">Loading articles…</p>}
        </div>
      </section>

      <section className="border-t border-border py-14 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeader>
            <p className="section-kicker text-accent">FAQ</p>
            <h2 className="display-type mt-5 text-[clamp(2.75rem,4.5vw,4.5rem)]">Questions, <span className="text-spectrum">answered.</span></h2>
          </SectionHeader>
          <FadeUp>
            <Accordion type="single" collapsible className="w-full border-t border-border">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`} className="border-border">
                  <AccordionTrigger className="py-5 text-left text-lg font-semibold hover:text-electric md:text-xl">{faq.question}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeUp>
        </div>
      </section>

      <section data-final-cta className="spectrum-band py-14 md:py-20">
        <div className="spectrum-grain absolute inset-0" />
        <div className="container relative z-10">
          <FadeUp>
            <p className="section-kicker">Real Campaigns · Real Opportunities</p>
            <h2 data-no-reveal data-letters className="display-type mt-6 text-[clamp(3.75rem,10vw,8.5rem)]">Ready to <br />grow?</h2>
            <div data-cta-card className="mt-8 flex flex-col gap-6 border-t border-primary-foreground/30 pt-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-lg text-lg leading-relaxed text-primary-foreground/80">You tell us who your ideal client is, and we go out and find them for you!</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/contact" className="btn-pill">Get A Free Quote <ArrowUpRight className="h-4 w-4" /></Link>
                <a href={brand.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary"><Phone className="h-4 w-4" />{brand.phoneDisplay}</a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
