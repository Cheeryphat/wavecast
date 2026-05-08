import React from "react";

import bannerImg from "@/public/banner.png"
import Link from "next/link";
import Image from "next/image";
export default function RecentEpisode() {
  return (
    <>
      <div className="dark-section">
        <div className="px-[8%] lg:px-[16%] py-30 pb-0 md:pb-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="w-full lg:w-1/1">
              <div className="title flex flex-col gap-2">
                <div>
                  <h2
                    className="inline-block px-4 py-2 rounded-full text-(--prim) 
                                     text-2xl font-normal border border-(--prim)"
                  >
                    <i className="bi bi-rocket-takeoff pe-4"></i>
                    Recent Episode
                  </h2>
                </div>
                <h1 className="text-5xl md:text-6xl font-semibold mt-7 mb-5">
                  Explore Our Recent Talks
                </h1>
              </div>
            </div>
            <div className="w-full lg:w-1/2">

              <p>Dive into the most recent episodes that just hit the airwaves. Discover whats trending.</p>
              <button className="btn btn2 mt-4" style={{ fontWeight: 500 }}>
                View All Episode <i className="bi bi-eye "></i>
              </button>
            </div>
          </div>
        </div>
        <div className="mt-10 px-[8%] lg:px-[16%] pb-30">
          <div className="episodeBanner bg-[#FFCA79] px-5 rounded-2xl pb-5 lg:pb-0">
            <div className="flex flex-col lg:flex-row justify-center lg:justify-between gap-0 lg:gap-5">
              <div className="w-full lg:w-1/2">
                <Image src={bannerImg} alt="bannerImg" className="w-full h-full" />

              </div>
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-5 py-5">
                  <Link href="/app/pages" >
                    <h2 className="text-(--text) hover:text-black">
                      <i className="bi bi-mic">Devon Lane</i>
                    </h2>
                  </Link>
                  <h2 className="text-(--text)">
                    <i className="bi bi-clock pe-1"></i>4hr 12mins
                  </h2>
                  <div className="flex items-center gap-3">
                    <i className="bi bi-balloon-heart mt-3 text-(--text) text-xl"></i>
                    <div className="music-waves"></div>
                  </div>
                </div>
                <h2 className="text-(--text) text-4xl font-semi-bold">Innovation Insights: Diving Deep into Future Tech Trends</h2>
                <p className="text-(--text)">Ever wondered what happens behind the scenes? Join us for a candid conversation about podcasting and more.</p>
                <div className="flex justify-between items-center gap-5">
                  <Link href="/app/pages" className="flex items-center gap-2 group">
                    <i className="bi bi-play p-4 bg-black rounded-full flex items-center justify-center text-(--prim) text-2xl group-hover:bg-(--second)"></i>
                    <h2 className="text-xl underline text-black group-hover:text-(--second) transition-all
                    duration-200">Listen Now</h2>
                  </Link>
                  <span className="bg-black text-(--prim) px-5 py-3 rounded-full text-xl ">
                    Episode 04
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row items-center gap-5 mt-10">
            <div className="w-full lg:w-1/2 ">
              <div className="p-6 rounded-2xl bg-(--graycolor)">
                <div className="flex flex-wrap items-center gap-5">
                  <Link href="/app/pages">
                    <h2 className="text-gray-300"><i className="bi bi-mic"></i> Devon Lane</h2>
                  </Link>
                  <h2 className="text-gray-300">
                    <i className="bi bi-clock pe-1"></i>4hr 12mins
                  </h2>
                  <div className="flex items-center gap-3">
                    <i className="bi bi-balloon-heart mt-3 text-gray-300 text-xl"></i>
                    <div className="music-waves2"></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
