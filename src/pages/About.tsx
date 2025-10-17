import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, Target, Eye, Heart, TrendingUp, Users2, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "Sustainability First",
      description: "We believe in protecting our planet through practical, scalable solutions to food waste."
    },
    {
      icon: Users2,
      title: "Community Driven",
      description: "Building connections between businesses and consumers creates stronger, more resilient communities."
    },
    {
      icon: Heart,
      title: "Accessibility Matters",
      description: "Quality food should be accessible to everyone, regardless of income level."
    },
    {
      icon: TrendingUp,
      title: "Mutual Benefit",
      description: "Our platform succeeds when both businesses and consumers thrive together."
    }
  ];

  const impactMetrics = [
    { icon: Leaf, value: "100,000+", label: "Meals Saved from Waste", color: "text-primary" },
    { icon: Users2, value: "50,000+", label: "Active Users", color: "text-accent" },
    { icon: Globe, value: "500+", label: "Partner Businesses", color: "text-secondary" },
    { icon: TrendingUp, value: "$2.5M+", label: "Revenue Recovered", color: "text-primary" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="gradient-hero py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">About Alpha</h1>
            <p className="text-xl md:text-2xl opacity-95 animate-fade-in">
              We're on a mission to eradicate food waste while making quality food accessible to everyone
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                  <Target className="w-5 h-5" />
                  <span className="font-semibold">Our Mission</span>
                </div>
                <h2 className="text-4xl font-bold mb-6">Transforming the Food System, One Meal at a Time</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Alpha was born from a simple observation: perfectly good food is wasted every day while millions of people struggle to afford nutritious meals. We knew there had to be a better way.
                </p>
                <p className="text-lg text-muted-foreground">
                  By connecting local businesses with conscious consumers through innovative technology, we're creating a sustainable food ecosystem that benefits everyone—businesses recover revenue, consumers save money, and our planet gets a break.
                </p>
              </div>
              <div className="animate-fade-in">
                <Card className="border-2 border-primary/20 shadow-elevated">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6 text-center">Our Impact So Far</h3>
                    <div className="space-y-6">
                      {impactMetrics.map((metric, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="gradient-hero w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                            <metric.icon className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div>
                            <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                            <div className="text-sm text-muted-foreground">{metric.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6">
              <Eye className="w-5 h-5" />
              <span className="font-semibold">Our Vision</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">A World Without Food Waste</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We envision a future where surplus food seamlessly finds its way to appreciative consumers instead of landfills. Where every business, from corner bakeries to major grocers, has the tools to minimize waste and maximize value. Where conscious consumers can make sustainable choices without compromising on quality or affordability.
            </p>
            <p className="text-lg text-muted-foreground">
              This isn't just about technology—it's about changing mindsets, building communities, and creating lasting impact at scale.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-smooth shadow-soft hover:shadow-medium animate-fade-in-up">
                <CardContent className="p-8">
                  <div className="flex gap-6">
                    <div className="gradient-hero w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p>
                Alpha started in 2023 when our founding team witnessed firsthand the staggering amount of perfectly good food being discarded by local businesses at the end of each day. At the same time, we saw people in our community struggling to afford fresh, quality meals.
              </p>
              <p>
                The disconnect was clear, but the solution wasn't simple. It required building trust between businesses and consumers, creating seamless technology, and changing long-held perceptions about surplus food. Most importantly, it required a model where everyone wins.
              </p>
              <p>
                Starting with a handful of pioneering bakeries and cafés in our hometown, we launched Alpha as a simple mobile app connecting surplus food with eager buyers. The response was overwhelming. Businesses saw immediate value in recovering revenue from food they would have thrown away. Consumers loved accessing quality food at accessible prices while contributing to sustainability.
              </p>
              <p>
                Today, Alpha operates in cities nationwide, partnering with 500+ businesses and serving 50,000+ active users. We've facilitated the rescue of over 100,000 meals and helped recover more than $2.5 million in revenue that would have been lost to waste.
              </p>
              <p className="text-foreground font-semibold text-xl">
                But we're just getting started. Every meal saved is a step toward our vision of a world without food waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="gradient-hero rounded-3xl p-12 md:p-16 text-center shadow-elevated max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Whether you're a consumer looking to save money or a business wanting to reduce waste, we'd love to have you as part of the Alpha community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="accent" size="xl">
                <Link to="/consumer-app">Get the App</Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/partner">Become a Partner</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
