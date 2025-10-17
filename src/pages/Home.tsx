import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, DollarSign, Users, TrendingUp, MapPin, ShoppingBag, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-food.jpg";
import communityImage from "@/assets/community.jpg";

const Home = () => {
  const consumerBenefits = [
    { icon: DollarSign, title: "Save Money", description: "Get delicious food at up to 70% off retail prices" },
    { icon: Leaf, title: "Help the Planet", description: "Reduce food waste and your carbon footprint" },
    { icon: MapPin, title: "Discover Local", description: "Support local businesses in your community" },
  ];

  const businessBenefits = [
    { icon: TrendingUp, title: "Recover Revenue", description: "Turn surplus into profit instead of waste" },
    { icon: Users, title: "Attract Customers", description: "Reach eco-conscious consumers actively looking for deals" },
    { icon: Leaf, title: "Boost Sustainability", description: "Enhance your brand's environmental credentials" },
  ];

  const howItWorks = [
    { step: "1", title: "Discover", description: "Browse deals from local businesses on our interactive map", icon: MapPin },
    { step: "2", title: "Purchase", description: "Buy your Discovery Bag through our secure app", icon: ShoppingBag },
    { step: "3", title: "Pick Up", description: "Collect your food at the designated time", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[750.8px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Fresh, delicious food items" 
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-overlay"></div>
        </div>
        <div className="container mx-auto px-6 py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up leading-tight tracking-tight">
              Combat Waste.<br />
              Save Money. Eat Smarter.
            </h1>
            <p className="text-lg md:text-xl mb-10 opacity-90 animate-fade-in-up max-w-2xl mx-auto font-light">
              Join thousands connecting with local businesses to rescue perfectly good food at great prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Button asChild variant="hero" size="lg" className="shadow-elevated">
                <Link to="/consumer-app">Find Deals Near You</Link>
              </Button>
              <Button asChild variant="accent" size="lg" className="shadow-elevated">
                <Link to="/partner">Partner With Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Consumer Benefits */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">For Consumers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              Enjoy quality food while making a positive impact
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {consumerBenefits.map((benefit, index) => (
              <Card key={index} className="border border-border hover:border-primary/50 transition-smooth shadow-soft hover:shadow-medium animate-fade-in-up group">
                <CardContent className="p-8 text-center">
                  <div className="gradient-hero w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-smooth">
                    <benefit.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">For Businesses</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              Transform waste into opportunity and grow your impact
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {businessBenefits.map((benefit, index) => (
              <Card key={index} className="border border-border hover:border-secondary/50 transition-smooth shadow-soft hover:shadow-medium animate-fade-in-up bg-card group">
                <CardContent className="p-8 text-center">
                  <div className="gradient-accent w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-smooth">
                    <benefit.icon className="w-7 h-7 text-secondary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="secondary" size="lg" className="shadow-soft">
              <Link to="/partner">Learn More About Partnerships</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">How It Works</h2>
            <p className="text-lg text-muted-foreground font-light">Simple, fast, and sustainable</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {howItWorks.map((step, index) => (
              <div key={index} className="relative text-center animate-fade-in-up">
                <div className="gradient-hero w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-medium">
                  <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border"></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Button asChild variant="outline" size="lg" className="shadow-soft">
              <Link to="/how-it-works">See Detailed Process</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight leading-tight">Join Our Growing Community</h2>
              <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                Every day, thousands of people use Alpha to discover amazing food deals while making a positive impact on the environment. Together, we're building a more sustainable food system.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-base">Over 100,000 meals saved from waste</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-base">500+ partner businesses</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-base">Growing in cities nationwide</span>
                </div>
              </div>
              <Button asChild variant="hero" size="lg" className="shadow-soft">
                <Link to="/about">Learn About Our Mission</Link>
              </Button>
            </div>
            <div className="animate-fade-in">
              <img 
                src={communityImage} 
                alt="Happy community members with fresh food" 
                className="rounded-2xl shadow-elevated w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="gradient-hero rounded-2xl p-12 md:p-16 text-center shadow-elevated max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 tracking-tight">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-light">
              Whether you're looking for great deals or want to reduce waste at your business, Alpha makes it easy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="accent" size="lg" className="shadow-medium">
                <Link to="/consumer-app">Download the App</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-medium">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
