"use client"
import React, { useRef } from "react";
import { motion } from "framer-motion";
import Section from '@/components/ui/section'
import { SectionHeadingDark } from "./ui/section-heading";
const ReelShow = () => {
    // Your 7 Cloudinary videos (forced mp4)
    const videos = [
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_6222_wzord7.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_6203_tl6xde.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_6529_hencwi.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_9967_icara6.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_2790_brvmn6.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_2845_qtbnle.mp4",
        "https://res.cloudinary.com/drk8b86b2/video/upload/f_mp4/IMG_8874_e9nnkl.mp4"
    ];

    const trackRef = useRef(null);
    const cardWidth = 280; // same as before

    return (
        <Section className="bg-background">
            <div className="w-full  bg-black flex-col items-center justify-center overflow-hidden">
                <SectionHeadingDark
                    subtitle="(Reel Show)"
                    title="Our Reels"
                    alignment="center"
                    fadeEffect={true}
                    fadeDirection="bottom"
                    className="relative z-20 "
                />
                <div className="relative w-full h-[28rem] overflow-hidden">

                    {/* Top Curve */}
                    <div
                        className="absolute bg-black z-10"
                        style={{
                            width: "calc(100vw + 120px)",
                            height: "120px",
                            borderRadius: "45%",
                            left: "-60px",
                            top: "-84px",
                        }}
                    />

                    {/* Bottom Curve */}
                    <div
                        className="absolute bg-black z-10"
                        style={{
                            width: "calc(100vw + 120px)",
                            height: "120px",
                            borderRadius: "45%",
                            left: "-60px",
                            bottom: "-84px",
                        }}
                    />

                    {/* Video Cards Drag Carousel */}
                    <motion.div
                        ref={trackRef}
                        className="flex items-center h-full absolute left-0 top-0"
                        drag="x"
                        dragConstraints={{
                            left: -(videos.length * cardWidth - (typeof window !== "undefined" ? window.innerWidth : 1200) + 100),
                            right: 0,
                        }}
                    >
                        {videos.map((videoUrl, index) => (
                            <div
                                key={index}
                                className="mx-2 w-64 aspect-[9/16] bg-black rounded-lg overflow-hidden shadow-lg flex-shrink-0 cursor-grab active:cursor-grabbing"
                            >
                                <video
                                    // className="w-full h-full"
                                    src={videoUrl}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </Section>

    );
};

export default ReelShow;
