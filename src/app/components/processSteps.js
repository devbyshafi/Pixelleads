import { FiFileText, FiPackage, FiSearch } from "react-icons/fi";

export function createProcessSteps(sampleSlug) {
  return [
    {
      label: "Find",
      title: "Find the right dataset",
      icon: FiSearch,
      description: "Search by industry, region, or dataset name to find listings that fit your audience.",
      href: "/datasets",
      action: "Browse datasets",
      details: ["Industry", "Region", "Dataset name"],
    },
    {
      label: "Preview",
      title: "Check the fields and price",
      icon: FiFileText,
      description: "Open a listing to review its available fields, record counts, and pricing. Check a sample when one is available.",
      href: sampleSlug ? `/datasets/${encodeURIComponent(sampleSlug)}?preview=1#preview-section` : "/datasets",
      action: sampleSlug ? "Open sample preview" : "Explore dataset listings",
      details: ["Available fields", "Record count", "Pricing"],
    },
    {
      label: "Order",
      title: "Place your order",
      icon: FiPackage,
      description: "Choose a quantity and submit your crypto payment proof. Track delivery on your order page.",
      href: "/faq",
      action: "Payment and delivery FAQ",
      details: ["Standard order", "Custom request"],
    },
  ];
}
