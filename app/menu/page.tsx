"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  MapPin,
  Phone,
  Star,
  Utensils,
  Leaf,
  Heart,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { useChat } from "@/hooks/use-chat";

const menuCategories = [
  {
    id: "appetizers",
    name: "Appetizers",
    icon: Utensils,
    items: [
      {
        name: "Bruschetta Classica",
        description: "Toasted bread with tomatoes, basil, garlic, and olive oil",
        price: "$12",
        badges: ["Vegetarian"],
        popular: true,
      },
      {
        name: "Calamari Fritti",
        description: "Golden-fried squid rings with marinara sauce",
        price: "$16",
        badges: [],
      },
      {
        name: "Caprese Salad",
        description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze",
        price: "$14",
        badges: ["Vegetarian"],
      },
      {
        name: "Antipasto Bella Vista",
        description: "Cured meats, cheeses, olives, and marinated vegetables",
        price: "$22",
        badges: [],
        popular: true,
      },
    ],
  },
  {
    id: "pastas",
    name: "Pasta & Risotto",
    icon: Heart,
    items: [
      {
        name: "Spaghetti Carbonara",
        description: "Creamy egg sauce with pancetta and parmesan",
        price: "$24",
        badges: [],
        popular: true,
      },
      {
        name: "Linguine alle Vongole",
        description: "Pasta with fresh clams, garlic, white wine, and parsley",
        price: "$28",
        badges: [],
      },
      {
        name: "Truffle Risotto",
        description: "Creamy arborio rice with black truffle and parmesan",
        price: "$32",
        badges: ["Vegetarian"],
        popular: true,
      },
      {
        name: "Penne all'Arrabbiata",
        description: "Spicy tomato sauce with garlic and red chili",
        price: "$20",
        badges: ["Vegetarian", "Spicy"],
      },
      {
        name: "Lasagna Bolognese",
        description: "Layers of pasta with meat sauce, béchamel, and cheese",
        price: "$26",
        badges: [],
      },
    ],
  },
  {
    id: "mains",
    name: "Main Courses",
    icon: Zap,
    items: [
      {
        name: "Osso Buco",
        description: "Braised veal shanks with gremolata and saffron risotto",
        price: "$42",
        badges: [],
        popular: true,
      },
      {
        name: "Sea Bass Piccata",
        description: "Pan-seared sea bass with capers, lemon, and white wine",
        price: "$38",
        badges: ["Gluten-Free"],
      },
      {
        name: "Chicken Marsala",
        description: "Chicken breast with mushrooms in marsala wine sauce",
        price: "$32",
        badges: [],
      },
      {
        name: "Filetto di Manzo",
        description: "Grilled beef tenderloin with roasted vegetables",
        price: "$48",
        badges: [],
        popular: true,
      },
      {
        name: "Eggplant Parmigiana",
        description: "Breaded eggplant with marinara and mozzarella",
        price: "$24",
        badges: ["Vegetarian"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: Star,
    items: [
      {
        name: "Tiramisu",
        description: "Classic Italian dessert with espresso and mascarpone",
        price: "$12",
        badges: ["Vegetarian"],
        popular: true,
      },
      {
        name: "Panna Cotta",
        description: "Vanilla custard with berry compote",
        price: "$10",
        badges: ["Vegetarian", "Gluten-Free"],
      },
      {
        name: "Cannoli Siciliani",
        description: "Crispy shells with ricotta and chocolate chips",
        price: "$11",
        badges: [],
      },
      {
        name: "Gelato Selection",
        description: "Three scoops of your choice from our daily selection",
        price: "$9",
        badges: ["Vegetarian", "Gluten-Free"],
      },
    ],
  },
];

export default function MenuPage() {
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
            <Link href="/menu" className="text-orange-600 font-semibold">Menu</Link>
            <Link href="/contact" className="text-foreground hover:text-orange-600 transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text text-transparent">
            Our Menu
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our authentic Italian cuisine, crafted with the finest ingredients and traditional techniques
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <Leaf className="w-3 h-3 mr-1" />
              Vegetarian Options
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Fresh Daily
            </Badge>
            <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
              <Heart className="w-3 h-3 mr-1" />
              Made with Love
            </Badge>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="appetizers" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              {menuCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center gap-2 data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.name}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {menuCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="mb-6 text-center">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">{category.name}</h2>
                  <p className="text-muted-foreground">
                    {category.id === "appetizers" && "Start your meal with our delicious appetizers"}
                    {category.id === "pastas" && "Handmade pasta and creamy risottos, prepared fresh daily"}
                    {category.id === "mains" && "Our finest main courses, featuring premium ingredients"}
                    {category.id === "desserts" && "Sweet endings to your perfect meal"}
                  </p>
                </div>

                <div className="grid gap-6">
                  {category.items.map((item, index) => (
                    <Card
                      key={index}
                      className="p-6 hover:shadow-lg transition-all duration-300 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-orange-100 dark:border-orange-800/30"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-semibold">{item.name}</h3>
                            {item.popular && (
                              <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                                <Star className="w-3 h-3 mr-1" />
                                Popular
                              </Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground mb-3">{item.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {item.badges.map((badge, badgeIndex) => (
                              <Badge
                                key={badgeIndex}
                                variant="outline"
                                className="text-xs border-green-200 text-green-700 dark:border-green-700 dark:text-green-400"
                              >
                                {badge === "Vegetarian" && <Leaf className="w-3 h-3 mr-1" />}
                                {badge === "Spicy" && <Zap className="w-3 h-3 mr-1" />}
                                {badge === "Gluten-Free" && <Heart className="w-3 h-3 mr-1" />}
                                {badge}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{item.price}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Have questions about our menu or need recommendations? Our AI assistant is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8">
              <Phone className="w-4 h-4 mr-2" />
              Call for Reservation
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={openChat}
              className="border-orange-200 hover:bg-orange-50 dark:border-orange-800 dark:hover:bg-orange-900/20 px-8"
            >
              Chat with AI Assistant
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}