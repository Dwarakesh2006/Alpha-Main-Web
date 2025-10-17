import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, CreditCard, Bell, Heart, Smartphone, Star, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import appMockup from "@/assets/app-mockup.png";

const ConsumerApp = () => {
  const features = [
    {
      icon: MapPin,
      title: "Interactive Map Discovery",
      description: "Browse available Discovery Bags on an intuitive map. See real-time availability, distances, and business details at a glance."
    },
    {
      icon: CreditCard,
      title: "Secure In-App Payments",
      description: "Pay safely with our encrypted payment system. Support all major cards, Apple Pay, and Google Pay for seamless checkout."
    },
    {
      icon: Bell,
      title: "Personalized Deal Alerts",
      description: "Get notified when your favorite businesses or cuisines post new deals. Never miss an opportunity to save and help the planet."
    },
    {
      icon: Heart,
      title: "Favorite Stores",
      description: "Save your preferred businesses for quick access. Build a list of go-to spots and support your local favorites."
    },
    {
      icon: Star,
      title: "Reviews & Ratings",
      description: "Read authentic reviews from other users. Share your experiences to help the community make informed choices."
    },
    {
      icon: Smartphone,
      title: "Digital Pickup Codes",
      description: "No paper receipts needed. Show your unique QR code at pickup for a fast, contactless experience."
    }
  ];

  const benefits = [
    {
      stat: "Up to 70%",
      label: "Off Retail Prices"
    },
    {
      stat: "500+",
      label: "Partner Locations"
    },
    {
      stat: "4.8★",
      label: "User Rating"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="gradient-hero py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Your Gateway to Affordable Meals & Sustainable Choices
              </h1>
              <p className="text-xl opacity-95 mb-8">
                Discover delicious surplus food from local businesses at unbeatable prices. Save money while making a positive environmental impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="accent" size="xl" className="group">
                  <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Download on App Store
                </Button>
                <Button variant="outline" size="xl" className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary group">
                  <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Get it on Google Play
                </Button>
              </div>
            </div>
            <div className="flex justify-center animate-fade-in">
              <img 
                src={appMockup} 
                alt="Alpha mobile app interface showing local food deals" 
                className="max-w-md w-full drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center animate-fade-in-up">
                <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">{benefit.stat}</div>
                <div className="text-lg text-muted-foreground">{benefit.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features, Simple Experience</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to discover, purchase, and enjoy great food deals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-smooth shadow-soft hover:shadow-medium animate-fade-in-up">
                <CardContent className="p-8">
                  <div className="gradient-hero w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Getting Started is Easy</h2>
              <p className="text-xl text-muted-foreground">Your first deal is just three steps away</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center animate-fade-in-up">
                <div className="gradient-hero w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <span className="text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Download Alpha</h3>
                <p className="text-muted-foreground">Get the free app from the App Store or Google Play</p>
              </div>
              <div className="text-center animate-fade-in-up">
                <div className="gradient-hero w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <span className="text-2xl font-bold text-primary-foreground">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Create Account</h3>
                <p className="text-muted-foreground">Quick sign-up with email or social login</p>
              </div>
              <div className="text-center animate-fade-in-up">
                <div className="gradient-hero w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <span className="text-2xl font-bold text-primary-foreground">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Start Saving</h3>
                <p className="text-muted-foreground">Browse deals and make your first rescue!</p>
              </div>
            </div>

            <div className="text-center">
              <Button variant="hero" size="xl" className="group">
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Get the Alpha App Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* User Benefits */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">Why Users Love Alpha</h2>
            <div className="space-y-6">
              <Card className="border-2 shadow-soft">
                <CardContent className="p-8 text-left">
                  <div className="flex gap-4">
                    <div className="text-5xl">💰</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Save Serious Money</h3>
                      <p className="text-muted-foreground">
                        Regular Alpha users save an average of $40-60 per week on groceries and meals. That's over $2,500 per year!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-soft">
                <CardContent className="p-8 text-left">
                  <div className="flex gap-4">
                    <div className="text-5xl">🌍</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Make Real Impact</h3>
                      <p className="text-muted-foreground">
                        Every Discovery Bag you purchase helps reduce food waste and carbon emissions. Track your personal environmental impact in the app.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-soft">
                <CardContent className="p-8 text-left">
                  <div className="flex gap-4">
                    <div className="text-5xl">🏪</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Support Local</h3>
                      <p className="text-muted-foreground">
                        Discover amazing local businesses you might never have found otherwise. Build connections with your community while saving.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="gradient-hero rounded-3xl p-12 md:p-16 text-center shadow-elevated max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Start Saving?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of users already enjoying delicious food at amazing prices while helping the planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="xl" className="group">
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Download for iOS
              </Button>
              <Button variant="outline" size="xl" className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary group">
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Download for Android
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/80 mt-6">
              Free to download • No subscription required • Available nationwide
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConsumerApp;
