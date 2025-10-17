import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ShoppingBag, CheckCircle, Package, DollarSign, Users, Smartphone, CreditCard, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const consumerSteps = [
    {
      icon: Smartphone,
      title: "Download & Browse",
      description: "Get the Alpha app and discover local businesses offering Discovery Bags near you. Each bag is a surprise selection of quality surplus food."
    },
    {
      icon: MapPin,
      title: "Find Deals on the Map",
      description: "Use our interactive map to see available deals in real-time. Filter by cuisine, distance, or price to find your perfect match."
    },
    {
      icon: CreditCard,
      title: "Purchase Securely",
      description: "Reserve your Discovery Bag with our secure in-app payment system. You'll receive a confirmation and pickup details instantly."
    },
    {
      icon: Clock,
      title: "Pick Up Your Food",
      description: "Collect your Discovery Bag during the specified time window. Show your confirmation code and enjoy your delicious rescue!"
    }
  ];

  const businessSteps = [
    {
      icon: Package,
      title: "List Your Surplus",
      description: "At the end of the day, create a Discovery Bag with your quality surplus food. Set your price (typically 50-70% off) and availability window."
    },
    {
      icon: Users,
      title: "Customers Reserve",
      description: "Local consumers discover and purchase your Discovery Bags through the Alpha app. You'll receive instant notifications."
    },
    {
      icon: DollarSign,
      title: "Get Paid Automatically",
      description: "Funds are securely transferred to your account. Alpha handles all payment processing, so you can focus on your business."
    },
    {
      icon: CheckCircle,
      title: "Hand Off & Track Impact",
      description: "Customers collect their bags during the pickup window. Track your environmental impact and revenue through our partner dashboard."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="gradient-hero py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">How Alpha Works</h1>
          <p className="text-xl md:text-2xl opacity-95 max-w-3xl mx-auto animate-fade-in">
            A simple platform connecting businesses with surplus food to consumers who want quality meals at great prices
          </p>
        </div>
      </section>

      {/* For Consumers */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">For Consumers</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to saving money and reducing food waste
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {consumerSteps.map((step, index) => (
              <Card key={index} className="border-2 shadow-soft hover:shadow-medium transition-smooth animate-fade-in-up">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="gradient-hero w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="gradient-hero text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <h3 className="text-2xl font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-lg">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="hero" size="lg">
              <Link to="/consumer-app">Get the Alpha App</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* For Businesses */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">For Businesses</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Turn surplus into revenue with our streamlined partner process
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {businessSteps.map((step, index) => (
              <Card key={index} className="border-2 shadow-soft hover:shadow-medium transition-smooth animate-fade-in-up">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="gradient-accent w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="gradient-accent text-secondary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <h3 className="text-2xl font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-lg">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="secondary" size="lg">
              <Link to="/partner">Become a Partner</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What is a Discovery Bag */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="gradient-hero w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What's a Discovery Bag?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              A Discovery Bag is a surprise selection of quality surplus food from local businesses. Each bag contains items that would otherwise go to waste, offered at a fraction of the retail price.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              The contents are a surprise, but the value is guaranteed. It's like a delicious lucky dip that helps the planet!
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50-70%</div>
                <div className="text-muted-foreground">Off Retail Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Quality Food</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">0%</div>
                <div className="text-muted-foreground">Food Waste</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
