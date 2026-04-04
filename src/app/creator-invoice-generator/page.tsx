import type { Metadata } from "next";
import { CreatorContent } from "./creator-content";

export const metadata: Metadata = {
  title: "Creator Invoice Generator - Create Free Professional Creator Invoices",
  description: "Free creator invoice generator for YouTubers, streamers, influencers, and content creators worldwide. Create professional invoices in 60 seconds. No signup required. Download PDF instantly.",
  keywords: [
    "creator invoice generator",
    "YouTuber invoice",
    "influencer invoice",
    "content creator invoice",
    "streamer invoice",
    "free creator invoice",
    "online invoice generator"
  ],
};

export default function CreatorPage() {
  return <CreatorContent />;
}
