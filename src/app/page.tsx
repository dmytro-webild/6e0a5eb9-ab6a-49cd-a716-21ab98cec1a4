"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import AboutMetric from "@/components/sections/about/AboutMetric";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { AlertTriangle, Award, Building2, CheckCircle, Droplets, Eye, Phone, Shield, Sparkles, Star, Wrench, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="largeSmallSizeMediumTitles"
      background="none"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Plymouth Drainage"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "Why Us", id: "about" },
            { name: "FAQ", id: "faq" },
          ]}
          button={{
            text: "Call Now: 07878 116846",            href: "tel:07878116846"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Reliable Local Drainage Specialists in Plymouth"
          description="Fast, professional drainage solutions for homeowners and businesses. Emergency callouts available. Call for a free quote today."
          tag="24/7 Emergency Support"
          tagIcon={Phone}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Call Now: 07878 116846", href: "tel:07878116846" },
            { text: "Request a Callback", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813924894-bqwn3j2m.png",              imageAlt: "Professional drainage team at work"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813936862-nh4xkye4.png",              imageAlt: "Drain unblocking service"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813952105-m7lmyzib.png",              imageAlt: "CCTV drain inspection"
            },
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Choose Plymouth Drainage? Local Expertise You Can Trust"
          metrics={[
            { icon: Zap, label: "Fast Response Times", value: "30 mins" },
            { icon: Shield, label: "Local & Reliable", value: "10+ Years" },
            { icon: CheckCircle, label: "Professional Service", value: "100%" },
            { icon: Award, label: "Honest Advice", value: "24/7" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyFive
          title="Our Drainage Services"
          description="Comprehensive drainage solutions for residential and commercial properties in Plymouth"
          animationType="slide-up"
          features={[
            {
              title: "Blocked Drains",              description: "Swift unblocking of residential and commercial drainage systems. We tackle blockages caused by debris, hair, grease, and tree roots.",              icon: Droplets,
              mediaItems: [
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813848706-s5fhqy09.png",                  imageAlt: "Blocked drain service"
                },
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813348154-l5c8v2o2.jpg",                  imageAlt: "Professional drain solution"
                },
              ],
            },
            {
              title: "CCTV Drain Inspections",              description: "Advanced camera inspection of your drainage system to identify problems quickly and accurately. Includes full video report.",              icon: Eye,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/premium-photo/intricate-closeup-camera-inspection-sewer-pipe-detailed-analysis-monitoring_548264-98193.jpg?id=416965626",                  imageAlt: "CCTV drain inspection service"
                },
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813335053-aiq2616p.png",                  imageAlt: "Drainage diagnosis"
                },
              ],
            },
            {
              title: "Drain Cleaning",              description: "Professional cleaning and maintenance of drain systems to prevent future blockages and keep everything flowing smoothly.",              icon: Sparkles,
              mediaItems: [
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813861440-yr6c9dhd.png",                  imageAlt: "Drain cleaning service"
                },
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813873106-6qq2nqaj.png",                  imageAlt: "Professional maintenance"
                },
              ],
            },
            {
              title: "Emergency Drainage Callouts",              description: "Available 24/7 for urgent drainage emergencies. Same-day response for blocked toilets, burst pipes, and overflow issues.",              icon: AlertTriangle,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/brutal-beard-worker-man-suit-construction-worker-safety-orange-helmet-near-steel-pipes-with-tape-measure-hand_627829-11415.jpg?_wi=1",                  imageAlt: "Emergency drainage response"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/man-engaged-household-tasks-scenery_23-2151741196.jpg?_wi=2",                  imageAlt: "Emergency team ready"
                },
              ],
            },
            {
              title: "Drain Repairs",              description: "Full drain repair and replacement services for damaged, corroded, or misaligned pipes. Proper solutions that last.",              icon: Wrench,
              mediaItems: [
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813894590-lsyapjcc.png",                  imageAlt: "Drain pipe repair"
                },
                {
                  imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUctNOLSJy7GksqDwfCl6zTPHj/uploaded-1772813905539-on5osoaw.png",                  imageAlt: "Professional repair service"
                },
              ],
            },
            {
              title: "Commercial & Residential",              description: "We service both residential homes and commercial properties. From small apartments to large buildings, we've got you covered.",              icon: Building2,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/man-engaged-household-tasks-scenery_23-2151741196.jpg?_wi=3",                  imageAlt: "Commercial service team"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/brutal-beard-worker-man-suit-construction-worker-safety-orange-helmet-near-steel-pipes-with-tape-measure-hand_627829-11415.jpg?_wi=2",                  imageAlt: "Professional commercial work"
                },
              ],
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Local Plymouth Businesses"
          description="Join hundreds of satisfied customers who rely on Plymouth Drainage for professional, reliable service"
          tag="Local Partners"
          tagIcon={Star}
          tagAnimation="slide-up"
          names={[
            "Local Plymouth Business",            "Community Approved",            "Professional Certified",            "Customer Trusted",            "Quality Assured",            "Local Expert",            "Verified Professional"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real feedback from homeowners and businesses we've helped in Plymouth"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              role: "Homeowner",              company: "Plymouth",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-young-hispanic-male-blue-shirt-posing-against-white-wall_181624-44847.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Michael Chen",              role: "Property Manager",              company: "Local Building",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-long-haired-blonde-girl_1398-1553.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emma Rodriguez",              role: "Business Owner",              company: "Restaurant",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-digital-camera_641386-312.jpg",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              name: "David Williams",              role: "Homeowner",              company: "Plymouth",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/man-shirt-tie-standing_171337-10746.jpg",              imageAlt: "David Williams"
            },
            {
              id: "5",              name: "Lisa Thompson",              role: "Facilities Manager",              company: "Office Complex",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/vertical-portrait-successful-goodlooking-young-professional-headhunter-female-entrepreneur-office-worker-beige-blazer-look-away-cross-hands-chest-confident-manage-own-business_197531-30576.jpg",              imageAlt: "Lisa Thompson"
            },
            {
              id: "6",              name: "James Murphy",              role: "Homeowner",              company: "Plymouth",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/concentrated-young-lady-photographer_171337-3511.jpg",              imageAlt: "James Murphy"
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="auto"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our drainage services"
          faqs={[
            {
              id: "1",              title: "Do you charge for quotations?",              content: "No, all our quotations are completely free. We'll assess your drainage issue and provide a no-obligation quote for the work required."
            },
            {
              id: "2",              title: "How quickly can you respond to emergencies?",              content: "We aim to respond to emergency drainage calls within 30 minutes. Our 24/7 service ensures we're ready to help whenever you need us."
            },
            {
              id: "3",              title: "What areas do you service?",              content: "We cover Plymouth and all surrounding areas. For locations outside our usual service area, please call us on 07878 116846 to discuss."
            },
            {
              id: "4",              title: "Do you offer guarantees on your work?",              content: "Yes, we stand behind our work with comprehensive guarantees. All repairs and installations are fully guaranteed for your peace of mind."
            },
            {
              id: "5",              title: "How much do your services cost?",              content: "Prices vary depending on the specific job and what's required. We always provide free quotes so you know the cost before work begins. Call us today to discuss your needs."
            },
            {
              id: "6",              title: "Can you fix drains without digging?",              content: "Many issues can be resolved without excavation using our advanced CCTV inspection and drain clearing techniques. We'll advise the best approach for your situation."
            },
          ]}
          faqsAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={true}
          animationType="smooth"
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to solve your drainage problem? Contact Plymouth Drainage today for a free quote. Call now or request a callback and we'll get back to you within the hour."
          animationType="entrance-slide"
          buttons={[
            { text: "Call: 07878 116846", href: "tel:07878116846" },
            { text: "Email: plymouthdrainage@gmail.com", href: "mailto:plymouthdrainage@gmail.com" },
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Plymouth Drainage"
          columns={[
            {
              items: [
                { label: "Home", href: "#hero" },
                { label: "Services", href: "#services" },
                { label: "Why Us", href: "#about" },
              ],
            },
            {
              items: [
                { label: "Contact Us", href: "tel:07878116846" },
                { label: "Email", href: "mailto:plymouthdrainage@gmail.com" },
                { label: "FAQ", href: "#faq" },
              ],
            },
            {
              items: [
                { label: "Emergency Calls", href: "tel:07878116846" },
                { label: "24/7 Available", href: "#" },
                { label: "Free Quotes", href: "tel:07878116846" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}