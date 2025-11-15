"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  MapPin,
  Phone,
  Star,
  Utensils,
  Coffee,
  Wine,
  ChefHat,
  Heart,
  Sparkles,
  Calendar,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import Image from "next/image";
import { useChat } from "@/hooks/use-chat";

export default function Home() {
  const { openChat } = useChat();
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-orange-100 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-orange-600 dark:text-orange-400">Bella Vista</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-foreground hover:text-orange-600 transition-colors">Home</Link>
            <Link href="/menu" className="text-foreground hover:text-orange-600 transition-colors">Menu</Link>
            <Link href="/contact" className="text-foreground hover:text-orange-600 transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 mb-4">
              <Star className="w-3 h-3 mr-1" />
              Award-Winning Cuisine
            </Badge>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text text-transparent">
            Bella Vista Restaurant
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the finest Italian cuisine with a modern twist, crafted with passion and served with love
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8">
              <Calendar className="w-4 h-4 mr-2" />
              Reserve Table
            </Button>
            <Button size="lg" variant="outline" className="border-orange-200 hover:bg-orange-50 dark:border-orange-800 dark:hover:bg-orange-900/20 px-8">
              <Coffee className="w-4 h-4 mr-2" />
              View Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Bella Vista?</h2>
            <p className="text-lg text-muted-foreground">Discover what makes us special</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 border-orange-200/50 dark:border-orange-700/30">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Chefs</h3>
              <p className="text-muted-foreground">Our award-winning chefs bring decades of experience and passion to every dish</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 border-red-200/50 dark:border-red-700/30">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
              <p className="text-muted-foreground">We source only the finest local and imported ingredients for authentic flavors</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 border-amber-200/50 dark:border-amber-700/30">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ambiance</h3>
              <p className="text-muted-foreground">Elegant dining atmosphere perfect for romantic dinners and special celebrations</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-16 px-4 bg-white/50 dark:bg-gray-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Signature Dishes</h2>
            <p className="text-lg text-muted-foreground">Taste our most celebrated creations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Utensils className="w-16 h-16 text-orange-400 dark:text-orange-600" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Truffle Risotto</h3>
                <p className="text-sm text-muted-foreground mb-2">Creamy arborio rice with black truffle and parmesan</p>
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">$32</p>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-square bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Wine className="w-16 h-16 text-red-400 dark:text-red-600" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Osso Buco</h3>
                <p className="text-sm text-muted-foreground mb-2">Braised veal shanks with gremolata and saffron risotto</p>
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">$42</p>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Coffee className="w-16 h-16 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Sea Bass Piccata</h3>
                <p className="text-sm text-muted-foreground mb-2">Pan-seared sea bass with capers, lemon, and white wine</p>
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">$38</p>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-900/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-16 h-16 text-purple-400 dark:text-purple-600" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Tiramisu</h3>
                <p className="text-sm text-muted-foreground mb-2">Classic Italian dessert with espresso and mascarpone</p>
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">$12</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Hours and Location */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Hours & Location</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="font-semibold">Opening Hours</p>
                    <p className="text-muted-foreground">Tue-Thu: 5:00 PM - 10:00 PM</p>
                    <p className="text-muted-foreground">Fri-Sat: 5:00 PM - 11:00 PM</p>
                    <p className="text-muted-foreground">Sunday: 4:00 PM - 9:00 PM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-muted-foreground">123 Sunset Boulevard</p>
                    <p className="text-muted-foreground">Downtown District, City</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="font-semibold">Reservations</p>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                    <p className="text-muted-foreground">reservations@bellavista.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Chat with Our AI Assistant</h2>
              <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 border-orange-200/50 dark:border-orange-700/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="text-xl font-semibold">Bella Vista AI</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Have questions about our menu, ingredients, or need recommendations?
                  Our AI assistant is here to help you with personalized suggestions and
                  information about our restaurant.
                </p>
                <Button
                  onClick={openChat}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                >
                  Start Chat
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
