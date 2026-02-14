"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Settings2,
  EyeOff,
  Heart,
  Lock,
  ShoppingCart,
} from "lucide-react";

const collections = [
  {
    id: 1,
    title: "Reduced price",
    icon: "coins",
    locked: true,
  },
  {
    id: 2,
    title: "Profitable SaaS",
    icon: "chart",
    locked: false,
  },
  {
    id: 3,
    title: "Recast financials",
    icon: "dollar",
    locked: false,
  },
  {
    id: 4,
    title: "Under M&A advisory",
    icon: "briefcase",
    locked: false,
  },
  {
    id: 5,
    title: "Established startups",
    icon: "clock",
    locked: false,
  },
];

const criteriaListings = [
  {
    id: 1,
    type: "SaaS",
    title: "AI dubbing platform to translate, dub and publish and any videos in any language.",
    ttmRevenue: "$26k",
    ttmProfit: "$17k",
    askingPrice: "$50k",
  },
  {
    id: 2,
    type: "SaaS",
    title: "Turnkey AI social media content SaaS built for scale – run lean, grow fast, no devs needed",
    ttmRevenue: "$127k",
    ttmProfit: "$36k",
    askingPrice: "$40k",
  },
  {
    id: 3,
    type: "SaaS",
    title: "AI SaaS that turns ideas and long-form content into viral-ready short videos—fast",
    ttmRevenue: "$1k",
    ttmProfit: "$945",
    askingPrice: "$10k",
  },
  {
    id: 4,
    type: "SaaS",
    title: "Photo editing and investment tracking platform for real estate professionals",
    ttmRevenue: "$0",
    ttmProfit: "$0",
    askingPrice: "$15k",
  },
];

const startupsForYou = [
  {
    id: 1,
    type: "SaaS",
    title: "$200K TTM Profit, 5K+ Customers B2B platform",
  },
  {
    id: 2,
    type: "Ecommerce",
    title: "Shopify Dropshipping Lighting Brand US & Europe — $70k Profit TTM on $118k TTM Rev, 60% Growth",
  },
  {
    id: 3,
    type: "SaaS",
    title: "Tool that monetizes Telegram, Discord, or WhatsApp groups and communities in seconds",
  },
  {
    id: 4,
    type: "SaaS",
    title: "AI Text-to-Speech platform with recurring revenue",
  },
];

function SaaSIcon() {
  return (
    <div className="w-10 h-10 bg-[#f0f4ff] rounded-lg flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#4f5dd3]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    </div>
  );
}

function EcommerceIcon() {
  return (
    <div className="w-10 h-10 bg-[#fef3e7] rounded-lg flex items-center justify-center">
      <ShoppingCart className="w-5 h-5 text-[#f5a623]" />
    </div>
  );
}

function CollectionIcon({ type }: { type: string }) {
  if (type === "coins") {
    return (
      <div className="mb-3">
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex gap-0.5">
            <div className="w-6 h-5 bg-yellow-300 rounded-sm" />
            <div className="w-6 h-5 bg-yellow-400 rounded-sm" />
          </div>
          <div className="flex gap-0.5">
            <div className="w-6 h-5 bg-yellow-400 rounded-sm" />
            <div className="w-6 h-5 bg-yellow-500 rounded-sm" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-12 h-12 mb-3 text-[#4f5dd3]">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="8" y="8" width="32" height="32" rx="4" />
        <path d="M8 20h32M20 20v20" />
        <circle cx="32" cy="14" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function BrowsePage() {
  const [activeTab, setActiveTab] = useState("browse");

  return (
    <div className="min-h-screen bg-white">
      {/* App Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Nav */}
            <div className="flex items-center gap-10">
              <Link href="/" className="flex items-center gap-2">
                <svg className="h-8 w-8" viewBox="0 0 40 40" fill="none">
                  <path d="M20 4L4 20L20 36L36 20L20 4Z" fill="#4f5dd3" />
                  <path d="M20 10L10 20L20 30L30 20L20 10Z" fill="#6b78e8" />
                </svg>
                <span className="text-[#252553] font-bold text-xl">acquire</span>
              </Link>

              <nav className="flex items-center gap-8">
                <Link href="/dashboard/listings" className="text-[#4f5dd3] font-medium">
                  Listings
                </Link>
                <Link href="/dashboard/deals" className="text-gray-600 hover:text-[#252553] font-medium">
                  My deals
                </Link>
                <Link href="/dashboard/messages" className="text-gray-600 hover:text-[#252553] font-medium">
                  Inbox
                </Link>
              </nav>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Avatar group */}
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" />
                <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white" />
                <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white" />
              </div>

              <button type="button" className="text-gray-600 hover:text-[#252553] font-medium flex items-center gap-1">
                Need help?
              </button>

              <Button variant="ghost" className="text-[#4f5dd3] font-medium">
                Upgrade
              </Button>

              <div className="w-10 h-10 rounded-full bg-[#f0f2ff] border-2 border-[#4f5dd3] flex items-center justify-center">
                <span className="text-[#4f5dd3] font-semibold">V</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-gray-200 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("browse")}
            className={`pb-4 font-medium border-b-2 transition-colors ${
              activeTab === "browse"
                ? "text-[#252553] border-[#4f5dd3]"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Browse
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`pb-4 font-medium border-b-2 transition-colors ${
              activeTab === "all"
                ? "text-[#252553] border-[#4f5dd3]"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            All listings
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ai")}
            className={`pb-4 font-medium border-b-2 transition-colors ${
              activeTab === "ai"
                ? "text-[#252553] border-[#4f5dd3]"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            AI Agent
          </button>
        </div>

        {/* Collections */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#252553]">Collections</h2>
            <div className="flex items-center gap-2">
              <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4">
            {collections.map((collection) => (
              <Card
                key={collection.id}
                className={`p-5 cursor-pointer hover:shadow-md transition-shadow ${
                  collection.locked ? "border-dashed border-2 border-gray-300 bg-gray-50" : "border border-gray-200 hover:border-[#4f5dd3]"
                }`}
              >
                <CollectionIcon type={collection.icon} />
                {collection.locked && (
                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#f0f2ff] rounded-full text-xs text-[#4f5dd3] font-medium mb-2">
                    <Lock className="h-3 w-3" />
                    Upgrade to unlock
                  </div>
                )}
                <h3 className={`font-medium ${collection.locked ? "text-[#f5a623]" : "text-[#252553]"}`}>
                  {collection.title}
                </h3>
              </Card>
            ))}
          </div>
        </section>

        {/* Based on your criteria */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-[#252553]">Based on your criteria</h2>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex items-center gap-2 rounded-full">
                <Settings2 className="h-4 w-4" />
                Criteria
              </Button>
              <div className="flex items-center gap-1">
                <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {criteriaListings.map((listing) => (
              <Card
                key={listing.id}
                className="p-5 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 hover:border-[#4f5dd3]"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <SaaSIcon />
                    <span className="font-medium text-[#252553]">{listing.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                      <EyeOff className="h-5 w-5" />
                    </button>
                    <button type="button" className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded">
                      <Heart className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <p className="text-[#252553] leading-snug mb-6 line-clamp-3 min-h-[4.5rem]">
                  {listing.title}
                </p>

                {/* Metrics - horizontal layout */}
                <div className="flex items-end justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">TTM Revenue</p>
                    <p className="font-semibold text-[#252553]">{listing.ttmRevenue}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">TTM Profit</p>
                    <p className="font-semibold text-[#252553]">{listing.ttmProfit}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Asking Price</p>
                    <p className="font-semibold text-[#252553]">{listing.askingPrice}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Startups for you */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-[#252553]">Startups for you</h2>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
            <div className="flex items-center gap-1">
              <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {startupsForYou.map((listing) => (
              <Card
                key={listing.id}
                className="p-5 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 hover:border-[#4f5dd3]"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {listing.type === "Ecommerce" ? <EcommerceIcon /> : <SaaSIcon />}
                    <span className="font-medium text-[#252553]">{listing.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                      <EyeOff className="h-5 w-5" />
                    </button>
                    <button type="button" className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded">
                      <Heart className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <p className="text-[#252553] leading-snug line-clamp-3">
                  {listing.title}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="text-sm text-gray-500">2026 Acquire.com, Inc ™</span>
          <button type="button" className="text-sm text-gray-600 hover:text-[#252553] flex items-center gap-1">
            Support & more
            <ChevronRight className="h-4 w-4 rotate-90" />
          </button>
        </div>
      </footer>
    </div>
  );
}
