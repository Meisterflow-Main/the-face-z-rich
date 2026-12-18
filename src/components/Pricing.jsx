import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Calendar } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { BRAND } from "@/lib/brand";
import { useLanguage } from "@/lib/LanguageContext";

const PRICE_LIST_DE = [
  {
    id: "medical-skin-offer",
    title: "10% OFFER DERMALOGICA MEDICAL SKIN TREATMENT bis FEBRUAR 2027",
    tag: "10% OFFER",
    services: [
      { name: "3-er KUR 10% .1269.- EXOBOOSTER MICRONEEDELING 0.5 INKL. HOMESERUM", price: "1269", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689126&share=true&pId=2873845" },
    ],
  },
  {
    id: "red-carpet-offer",
    title: "10% OFFER ZFF RED CARPET LOOK bis 31. Oktober (nicht bei Abo)",
    tag: "10% OFFER",
    services: [
      { name: "LUMINFUSION", price: "220", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689154&share=true&pId=2873845" },
      { name: "NEU ! LONGEVITY GLOW TREAT", price: "202", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689176&share=true&pId=2873845" },
      { name: "TAGES-ABEND bis GALA MAKE-UP", price: "89", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689187&share=true&pId=2873845" },
    ],
  },
  {
    id: "hautanalyse-beratung",
    title: "HAUTANALYSE BERATUNG inkl. QUICKBOOST",
    services: [
      { name: "FACE-MAP und FACE-FIT", price: "95", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649277&share=true&pId=2873845" },
    ],
  },
  {
    id: "targeted-skin-solutions",
    title: "DERMALOGICA TARGETET SKIN SOLUTIONS TREATMENTS",
    services: [
      { name: "PRO CLEAR YOUNG BIG Teenager (ab 10-20 Jahre)", price: "160", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649500&share=true&pId=2873845" },
      { name: "PRO CLEAR YOUNG SMALL Teenager (10-20 Jahren)", price: "100", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649510&share=true&pId=2873845" },
      { name: "PRO BACK CLEAR Rückenreinigung", price: "100", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649516&share=true&pId=2873845" },
      { name: "PRO CLEAR Erwachsene", price: "225", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649519&share=true&pId=2873845" },
      { name: "PRO BRIGHT Pigmentaufhellend", price: "210", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649531&share=true&pId=2873845" },
      { name: "PRO CALM TREAT Beruhigend", price: "180", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649545&share=true&pId=2873845" },

    ],
  },
  {
    id: "signature-pro-skin",
    title: "DERMALOGICA SIGNATURE PRO SKIN TREATMENTS",
    services: [
      { name: "PRO SKIN 45 QUICK CLEAR", price: "180", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509969&share=true&pId=2873845" },
      { name: "PRO SKIN 60", price: "225", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509954&share=true&pId=2873845" },
      { name: "PRO SKIN 90", price: "270", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509940&share=true&pId=2873845" },
      { name: "ULTRA SKIN 120", price: "315", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509940&share=true&pId=2873845" },
    ],
  },
  {
    id: "minlen-kids",
    title: "NEU & EXCLUSIV! MINLEN KIDS UND TWEENS SKIN TREAT",
    tag: "NEU",
    services: [
      { name: "MINLEN GESICHTSBEHANDLUNG (ab 4-11 Jahren)", price: "65", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649617&share=true&pId=2873845" },
    ],
  },
  {
    id: "makeup-glowskin-janeiredale",
    title: "MAKE-UP mit GLOWSKINBEAUTY und JANE IREDALE",
    services: [
      { name: "MAKE-UP BERATUNG", price: "65", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A27441510&share=true&pId=2873845" },
      { name: "BRAUTMAKE-UP", price: "200", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A27441511&share=true&pId=2873845" },
    ],
  },
  {
    id: "kleiner-service",
    title: "NEU ! KLEINER SERVICE",
    tag: "NEU",
    services: [
      { name: "FACE QUICK FIX", price: "90", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649630&share=true&pId=2873845" },
    ],
  },
  {
    id: "homeservice",
    title: "NEU ! HOMESERVICE EXCLUSIV",
    tag: "NEU",
    services: [
      { name: "EXCLUSIVE HOME SKIN TREAT", price: "50", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649736&share=true&pId=2873845" },
    ],
  },
  {
    id: "adds-on-skin-treat",
    title: "ADDS ON SKIN TREAT",
    services: [
      { name: "NEU! BLACK EYEPADS inkl. SMART EYE DENSITY SERUM", price: "20", neu: true, bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649791&share=true&pId=2873845" },
      { name: "LASHTINT", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649803&share=true&pId=2873845" },
      { name: "NEU ! PLUMP PEEL & PHYTO E2", price: "20", neu: true, bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649830&share=true&pId=2873845" },
      { name: "WAX UPPERLIP", price: "25", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649836&share=true&pId=2873845" },
      { name: "BROW TINT", price: "35", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649843&share=true&pId=2873845" },
      { name: "BROWN SHAPE", price: "20", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649853&share=true&pId=2873845" },
      { name: "BLUE REPAIR MASK", price: "15", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649867&share=true&pId=2873845" },
      { name: "BT-COCKTAIL MASK", price: "15", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649872&share=true&pId=2873845" },
      { name: "WAX CHEEKS", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649879&share=true&pId=2873845" },
      { name: "WAX CHIN", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649888&share=true&pId=2873845" },
      { name: "WAX EAR", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649891&share=true&pId=2873845" },
      { name: "WAX NOSE", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649899&share=true&pId=2873845" },
    ],
  },
  {
    id: "ellebana-lashlift",
    title: "ELLEBANA LASHLIFT",
    services: [
      { name: "ELLEBAANA WIMPERNLIFT inkl. BLAUSCHWARZER WIMPERNFÄRBUNG", price: "150", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649657&share=true&pId=2873845" },
    ],
  },
  {
    id: "phytomer-spa-rueckenbehandlung",
    title: "PHYTOMER SPA RÜCKENBEHANDLUNG",
    services: [
      { name: "Phytomer Spa Rückenbehandlung", price: "60", note: "Add-on · 25 Min. · nur mit Gesichtsbehandlung ab Pro Skin 45", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A30700971&share=true&pId=2873845" },
    ],
  },
  {
    id: "quantum-angel-healing",
    title: "SELBSTHEILUNG / NEUANFANG QUANTUM-ANGEL-HEALING® (QEH) nach EVA-MARIA MORA",
    services: [
      { name: "NEUSTART SELBSTHEILUNG MIT ENGELN", price: "188", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649913&share=true&pId=2873845" },
    ],
  },
  {
    id: "cat-concierge",
    title: "CAT CONCIERGE",
    services: [
      { name: "Katzensitting bei dir zuhause", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29674305&share=true&pId=2873845" },
    ],
  },
];

const PRICE_LIST_EN = [
  {
    id: "medical-skin-offer",
    title: "10% OFFER DERMALOGICA MEDICAL SKIN TREATMENT until FEBRUARY 2027",
    tag: "10% OFFER",
    services: [
      { name: "EXOBOOSTER MICRONEEDLING 0.5 INCL. HOME SERUM", price: "470", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689126&share=true&pId=2873845" },
    ],
  },
  {
    id: "red-carpet-offer",
    title: "10% OFFER ZFF RED CARPET LOOK until 31 October (not with subscription)",
    tag: "10% OFFER",
    services: [
      { name: "LUMINFUSION", price: "220", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689154&share=true&pId=2873845" },
      { name: "NEW! LONGEVITY GLOW TREAT", price: "202", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689176&share=true&pId=2873845" },
      { name: "DAY-EVENING to GALA MAKE-UP", price: "89", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29689187&share=true&pId=2873845" },
    ],
  },
  {
    id: "hautanalyse-beratung",
    title: "SKIN ANALYSIS CONSULTATION incl. QUICKBOOST",
    services: [
      { name: "FACE-MAP and FACE-FIT", price: "95", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649277&share=true&pId=2873845" },
    ],
  },
  {
    id: "targeted-skin-solutions",
    title: "DERMALOGICA TARGETED SKIN SOLUTIONS TREATMENTS",
    services: [
      { name: "PRO CLEAR YOUNG BIG Teenager (from 10-20 years)", price: "160", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649500&share=true&pId=2873845" },
      { name: "PRO CLEAR YOUNG SMALL Teenager (10-20 years)", price: "100", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649510&share=true&pId=2873845" },
      { name: "PRO BACK CLEAR back treatment", price: "100", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649516&share=true&pId=2873845" },
      { name: "PRO CLEAR adults", price: "225", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649519&share=true&pId=2873845" },
      { name: "PRO BRIGHT brightening", price: "210", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649531&share=true&pId=2873845" },
      { name: "PRO CALM TREAT calming", price: "180", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649545&share=true&pId=2873845" },

    ],
  },
  {
    id: "signature-pro-skin",
    title: "DERMALOGICA SIGNATURE PRO SKIN TREATMENTS",
    services: [
      { name: "PRO SKIN 45 QUICK CLEAR", price: "180", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509969&share=true&pId=2873845" },
      { name: "PRO SKIN 60", price: "225", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509954&share=true&pId=2873845" },
      { name: "PRO SKIN 90", price: "270", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509940&share=true&pId=2873845" },
      { name: "ULTRA SKIN 120", price: "315", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29509940&share=true&pId=2873845" },
    ],
  },
  {
    id: "minlen-kids",
    title: "NEW & EXCLUSIVE! MINLEN KIDS AND TWEENS SKIN TREAT",
    tag: "NEW",
    services: [
      { name: "MINLEN FACIAL TREATMENT (from 4-11 years)", price: "65", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649617&share=true&pId=2873845" },
    ],
  },
  {
    id: "makeup-glowskin-janeiredale",
    title: "MAKE-UP with GLOWSKINBEAUTY and JANE IREDALE",
    services: [
      { name: "MAKE-UP CONSULTATION", price: "65", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A27441510&share=true&pId=2873845" },
      { name: "BRIDAL MAKE-UP", price: "200", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A27441511&share=true&pId=2873845" },
    ],
  },
  {
    id: "kleiner-service",
    title: "NEW! SMALL SERVICE",
    tag: "NEW",
    services: [
      { name: "FACE QUICK FIX", price: "90", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649630&share=true&pId=2873845" },
    ],
  },
  {
    id: "homeservice",
    title: "NEW! HOMESERVICE EXCLUSIVE",
    tag: "NEW",
    services: [
      { name: "EXCLUSIVE HOME SKIN TREAT", price: "50", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649736&share=true&pId=2873845" },
    ],
  },
  {
    id: "adds-on-skin-treat",
    title: "ADDS ON SKIN TREAT",
    services: [
      { name: "NEW! BLACK EYEPADS incl. SMART EYE DENSITY SERUM", price: "20", neu: true, bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649791&share=true&pId=2873845" },
      { name: "LASHTINT", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649803&share=true&pId=2873845" },
      { name: "NEW! PLUMP PEEL & PHYTO E2", price: "20", neu: true, bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649830&share=true&pId=2873845" },
      { name: "WAX UPPERLIP", price: "25", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649836&share=true&pId=2873845" },
      { name: "BROW TINT", price: "35", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649843&share=true&pId=2873845" },
      { name: "BROWN SHAPE", price: "20", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649853&share=true&pId=2873845" },
      { name: "BLUE REPAIR MASK", price: "15", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649867&share=true&pId=2873845" },
      { name: "BT-COCKTAIL MASK", price: "15", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649872&share=true&pId=2873845" },
      { name: "WAX CHEEKS", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649879&share=true&pId=2873845" },
      { name: "WAX CHIN", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649888&share=true&pId=2873845" },
      { name: "WAX EAR", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649891&share=true&pId=2873845" },
      { name: "WAX NOSE", price: "10", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649899&share=true&pId=2873845" },
    ],
  },
  {
    id: "ellebana-lashlift",
    title: "ELLEBANA LASHLIFT",
    services: [
      { name: "ELLEBANA LASH LIFT incl. BLUE-BLACK LASH TINT", price: "150", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649657&share=true&pId=2873845" },
    ],
  },
  {
    id: "phytomer-spa-rueckenbehandlung",
    title: "PHYTOMER SPA BACK TREATMENT",
    services: [
      { name: "Phytomer Spa Back Treatment", price: "60", note: "Add-on · 25 min · only with a facial treatment from Pro Skin 45", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A30700971&share=true&pId=2873845" },
    ],
  },
  {
    id: "quantum-angel-healing",
    title: "SELF-HEALING / NEW BEGINNING QUANTUM-ANGEL-HEALING® (QEH) by EVA-MARIA MORA",
    services: [
      { name: "NEW START SELF-HEALING WITH ANGELS", price: "188", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29649913&share=true&pId=2873845" },
    ],
  },
  {
    id: "cat-concierge",
    title: "CAT CONCIERGE",
    services: [
      { name: "Cat sitting at your home", price: "40", bookingUrl: "https://www.fresha.com/book-now/the-face-denise-claire-gadient-l38o3gpn/services?lid=2973074&eid=5255094&oiid=sv%3A29674305&share=true&pId=2873845" },
    ],
  },
];

function ServiceRow({ name, price, neu, neuLabel, bookingUrl, note }) {
  return (
    <a
      href={bookingUrl || BRAND.booking}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-4 py-3 border-b border-gold/10 last:border-0 group/service rounded-sm px-2 -mx-2 hover:bg-gold/5 transition-colors"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          {neu && (
            <span className="text-[10px] tracking-[0.15em] uppercase text-white bg-gold px-2 py-0.5 rounded-sm shrink-0">
              {neuLabel}
            </span>
          )}
          <span className="text-charcoal/80 group-hover/service:text-charcoal text-[15px] font-medium truncate transition-colors">{name}</span>
        </div>
        {note && (
          <span className="block text-[11px] sm:text-xs text-charcoal/50 font-normal mt-0.5">{note}</span>
        )}
      </div>
      <span className="font-heading text-xl font-semibold text-charcoal tabular-nums shrink-0">
        <span className="text-charcoal/40 text-xs font-body font-normal mr-1">CHF</span>{price}.–
      </span>
    </a>
  );
}

export default function Pricing() {
  const { t, lang } = useLanguage();
  const priceList = lang === "en" ? PRICE_LIST_EN : PRICE_LIST_DE;

  return (
    <section id="preise" className="bg-sand py-20 sm:py-28 px-5">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.25em] uppercase font-medium mb-3">
            {t("pricing_eyebrow")}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] font-semibold text-foreground leading-[1.12] tracking-[-0.02em] mb-4">
            {t("pricing_title")}
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("pricing_desc")}
          </p>
          <div className="hairline w-24 mx-auto mt-6" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion type="single" collapsible className="space-y-4">
            {priceList.map((cat) => (
              <AccordionItem
                key={cat.id}
                value={cat.id}
                className="bg-card border border-gold/15 rounded-lg px-6 shadow-sm overflow-hidden"
              >
                <AccordionTrigger className="hover:no-underline py-6 group">
                  <div className="flex items-center gap-3 text-left pr-4">
                    {cat.tag && (
                      <span className="text-[10px] tracking-[0.15em] uppercase text-white bg-gold px-2.5 py-1 rounded-sm shrink-0">
                        {cat.tag}
                      </span>
                    )}
                    <div>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-charcoal leading-tight">
                        {cat.title}
                      </h3>
                      {cat.note && (
                        <p className="text-charcoal/50 text-sm mt-0.5">{cat.note}</p>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-1">
                  <div className="mt-2">
                    {cat.services.map((s) => (
                      <ServiceRow key={s.name} {...s} neuLabel={t("pricing_neu")} />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>

        <ScrollReveal className="text-center mt-14" delay={0.1}>
          <p className="text-charcoal/50 text-sm mb-5 italic">
            {t("pricing_note")}
          </p>
          <a
            href={BRAND.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold hover:brightness-90 text-white font-semibold px-8 py-4 rounded-lg transition-all hover:shadow-lg hover:shadow-gold/30"
          >
            <Calendar size={18} />
            {t("pricing_book")}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}