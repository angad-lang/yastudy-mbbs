"use client";
import React from "react";
import dynamic from 'next/dynamic';

const HeroIndia = dynamic(() => import("./HeroIndia"));
const CategoryCards = dynamic(() => import("./CategoryCards"));
const FAQ = dynamic(() => import("./FAQ"));

export default function HomeClient() {
  return (
    <main className="min-h-screen flex flex-col">
      <HeroIndia />
      <CategoryCards />
      <FAQ />
    </main>
  );
}
