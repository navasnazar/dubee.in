// Real product photography from the Dubee Clothing Instagram (@dubee.in).

import blackTeeDenimSkirt from "../assets/instagram/01-black-tee-denim-skirt.jpg"
import butterflyTee from "../assets/instagram/02-butterfly-tee-profile.jpg"
import blackKurtiDupatta from "../assets/instagram/03-black-kurti-white-dupatta.jpg"
import rustKurta from "../assets/instagram/04-rust-kurta-sleeve.jpg"
import pinkShirtDenimSkirt from "../assets/instagram/05-pink-shirt-denim-skirt-bike.jpg"
import blackRuffleTop from "../assets/instagram/06-black-vneck-ruffle-top.jpg"
import blackRuffleDress from "../assets/instagram/07-black-ruffle-dress-sitting.jpg"
import lilacFloralMaxi from "../assets/instagram/08-lilac-floral-maxi-dress.jpg"
import creamJacketDenimSkirt from "../assets/instagram/09-cream-jacket-denim-skirt.jpg"
import blackMaxiHijab from "../assets/instagram/10-black-maxi-dress-hijab.jpg"

export const categories = [
  {
    id: "cat-ethnic",
    name: "Ethnic Edit",
    tagline: "Handcrafted drapes",
    image: blackKurtiDupatta,
  },
  {
    id: "cat-western",
    name: "Western Wear",
    tagline: "Everyday silhouettes",
    image: pinkShirtDenimSkirt,
  },
  {
    id: "cat-party",
    name: "Party Edit",
    tagline: "Statement pieces",
    image: blackRuffleDress,
  },
  {
    id: "cat-casual",
    name: "Casual Luxe",
    tagline: "Relaxed elegance",
    image: butterflyTee,
  },
]

export const products = [
  {
    id: "p1",
    name: "Signature Butterfly Tee",
    category: "Casual Luxe",
    price: 1299,
    compareAt: 1599,
    image: butterflyTee,
    isNew: true,
    tag: "Bestseller",
  },
  {
    id: "p2",
    name: "Noor Embroidered Kurti",
    category: "Ethnic Edit",
    price: 3199,
    compareAt: null,
    image: blackKurtiDupatta,
    isNew: true,
    tag: "New",
  },
  {
    id: "p3",
    name: "Noir Tee & Denim Skirt Set",
    category: "Western Wear",
    price: 2499,
    compareAt: 2999,
    image: blackTeeDenimSkirt,
    isNew: false,
    tag: "Sale",
  },
  {
    id: "p4",
    name: "Rumi Rust Silk Kurta",
    category: "Ethnic Edit",
    price: 3899,
    compareAt: null,
    image: rustKurta,
    isNew: false,
    tag: null,
  },
  {
    id: "p5",
    name: "Blush Shirt & Denim Skirt Set",
    category: "Western Wear",
    price: 2799,
    compareAt: null,
    image: pinkShirtDenimSkirt,
    isNew: true,
    tag: "New",
  },
  {
    id: "p6",
    name: "Aria Ruffle Wrap Top",
    category: "Party Edit",
    price: 1999,
    compareAt: 2499,
    image: blackRuffleTop,
    isNew: false,
    tag: "Sale",
  },
  {
    id: "p7",
    name: "Elowen Ruffle Midi Dress",
    category: "Party Edit",
    price: 3499,
    compareAt: null,
    image: blackRuffleDress,
    isNew: false,
    tag: "Bestseller",
  },
  {
    id: "p8",
    name: "Lilac Bloom Maxi Dress",
    category: "Ethnic Edit",
    price: 3499,
    compareAt: null,
    image: lilacFloralMaxi,
    isNew: true,
    tag: "New",
  },
  {
    id: "p9",
    name: "Sage Embroidered Jacket Set",
    category: "Casual Luxe",
    price: 2899,
    compareAt: null,
    image: creamJacketDenimSkirt,
    isNew: false,
    tag: null,
  },
  {
    id: "p10",
    name: "Vera Empire Maxi Dress",
    category: "Party Edit",
    price: 3199,
    compareAt: 3799,
    image: blackMaxiHijab,
    isNew: false,
    tag: "Sale",
  },
]

export const testimonials = [
  {
    id: "t1",
    name: "Ayesha R.",
    quote:
      "The quality is far beyond what I expected online. The Butterfly Tee fits like it was tailored for me.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Fathima K.",
    quote:
      "Fast delivery, beautiful packaging, and the ruffle dress was even prettier in person. Ordering again.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Meera S.",
    quote:
      "Dubee has become my go-to for occasion wear. Their ethnic edit is unmatched for the price.",
    rating: 4,
  },
]
