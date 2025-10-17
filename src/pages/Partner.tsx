import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Leaf, BarChart3, Shield, Smartphone, CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Partner = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Recover Lost Revenue",
      description: "Transform surplus food into profit. Our partners typically recover 30-50% of the retail value on items that would otherwise be discarded."
    },
    {
      icon: Users,
      title: "Attract New Customers",
      description: "Tap into our growing community of eco-conscious consumers. Many become regular customers at full price after discovering your business through Alpha."
    },
    {
      icon: Leaf,
      title: "Boost Sustainability Profile",
      description: "Demonstrate your commitment to environmental responsibility. Share your impact metrics and attract sustainability-minded customers."
    },
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      description: "Access detailed analytics on your waste patterns, revenue recovery, and environmental impact through our partner dashboard."
    },
    {
      icon: Shield,
      title: "Risk-Free Partnership",
      description: "No upfront costs or monthly fees. We only succeed when you do. Simple commission-based model with full payment protection."
    },
    {
      icon: Smartphone,
      title: "Easy to Use",
      description: "Our partner app is designed for busy teams. List a Discovery Bag in under 60 seconds. Manage everything from your smartphone or tablet."
    }
  ];

  const onboardingSteps = [
    { step: "1", title: "Sign Up", description: "Complete our simple online application" },
    { step: "2", title: "Get Verified", description: "We review your business details (typically 24-48 hours)" },
    { step: "3", title: "Setup Account", description: "Configure your profile and payment details" },
    { step: "4", title: "Go Live", description: "Start listing Discovery Bags and welcoming customers" }
  ];

  const faqs = [
    {
      question: "What types of food are suitable for Discovery Bags?",
      answer: "Any quality surplus food that's safe and fresh! This includes bakery items, prepared meals, fresh produce, packaged goods, and more. Items should be perfectly good to eat but might not sell before closing time or best-before dates."
    },
    {
      question: "How do payment settlements work?",
      answer: "Payments are processed automatically and transferred to your bank account weekly. We handle all payment processing, chargebacks, and customer support related to payments. You receive your share (typically 70-80% of the sale price) reliably and on time."
    },
    {
      question: "What are the costs?",
      answer: "There are no setup fees, monthly fees, or hardware costs. Alpha operates on a simple commission model - we take a small percentage of each sale (typically 20-30%) to cover payment processing, platform maintenance, and customer acquisition. You only pay when you make a sale."
    },
    {
      question: "What is a Discovery Bag?",
      answer: "A Discovery Bag is your opportunity to package surplus food creatively. It's a surprise selection for customers at a discounted price (typically 50-70% off). You decide what goes in, the price point, and pickup times. The 'surprise' element adds excitement while giving you flexibility in managing inventory."
    },
    {
      question: "How much time does this take daily?",
      answer: "Most partners spend just 5-10 minutes per day. Simply assess your surplus near closing time, create a Discovery Bag in our app, and hand it to customers when they arrive. Our streamlined process is designed for busy operations."
    },
    {
      question: "Can I customize pickup times?",
      answer: "Absolutely! You have full control over pickup windows. Most partners offer 30-60 minute slots before closing or during quiet periods. This flexibility helps manage customer flow and suits your operational needs."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="gradient-hero py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Partner with Alpha: Transform Waste into Opportunity
            </h1>
            <p className="text-xl md:text-2xl opacity-95 mb-8 animate-fade-in">
              Join 500+ businesses reducing waste, recovering revenue, and attracting eco-conscious customers
            </p>
            <Button asChild variant="accent" size="xl" className="animate-fade-in">
              <a href="https://docs.google.com/forms" target="_blank" rel="noopener noreferrer">
                Join Our Network Today
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Partner with Alpha?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive benefits designed for modern food businesses
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-smooth shadow-soft hover:shadow-medium animate-fade-in-up">
                <CardContent className="p-8">
                  <div className="gradient-hero w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding Process */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple Onboarding Process</h2>
            <p className="text-xl text-muted-foreground">Get started in just a few easy steps</p>
          </div>
          
          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6">
            {onboardingSteps.map((step, index) => (
              <div key={index} className="relative text-center animate-fade-in-up">
                <div className="gradient-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <span className="text-2xl font-bold text-secondary-foreground">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                {index < onboardingSteps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-3 text-secondary w-6 h-6" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="secondary" size="lg">
              <a href="https://docs.google.com/forms" target="_blank" rel="noopener noreferrer">
                Start Application
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Partner Impact</h2>
            <p className="text-xl text-muted-foreground">Real results from businesses like yours</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-gradient mb-2">$2.5M+</div>
                <div className="text-muted-foreground">Revenue Recovered</div>
              </CardContent>
            </Card>
            <Card className="border-2 border-primary/20 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-gradient mb-2">100k+</div>
                <div className="text-muted-foreground">Meals Saved</div>
              </CardContent>
            </Card>
            <Card className="border-2 border-primary/20 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="text-5xl font-bold text-gradient mb-2">500+</div>
                <div className="text-muted-foreground">Active Partners</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Partner FAQs</h2>
            <p className="text-xl text-muted-foreground">Common questions from prospective partners</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-2 rounded-lg px-6 bg-background shadow-soft">
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="gradient-hero rounded-3xl p-12 md:p-16 text-center shadow-elevated max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Join Alpha?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Start reducing waste and recovering revenue today. No setup fees, no commitment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="accent" size="xl">
                <a href="https://docs.google.com/forms" target="_blank" rel="noopener noreferrer">
                  Apply Now
                </a>
              </Button>
              <Button asChild variant="outline" size="xl" className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="mailto:partners@alpha.com">Email Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partner;
