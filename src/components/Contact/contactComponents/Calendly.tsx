"use client";
import { InlineWidget } from "react-calendly";

export default function Calendly() {
  return (
    <InlineWidget
      url="https://calendly.com/contact-williammauroux/30min?primary_color=d27d1e&hide_gdpr_banner=1"
      styles={{ height: "810px", overflow: "hidden" }}
    />
  );
}
