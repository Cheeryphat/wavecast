import React from "react";
import Hero from "@/app/pages/index/Hero/page"
import FeaturedShows  from "@/app/pages/index/FeaturedShows/page"
import Navbar from "@/app/Components/Nav/Navbar"
import WhyChooseUs from "./WhyChooseUs/page";
import RecentEpisode from "./RecentEpisode/page";
export default function Index() {
    return (
        <>
            <Navbar />

            <Hero />
            <FeaturedShows />
            <WhyChooseUs/>
            <RecentEpisode/>
        </>)
}