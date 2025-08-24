import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'

export default function LogoCloud() {
    return (
        (<section className="bg-background overflow-hidden py-16">
            <div className="group relative m-auto max-w-7xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    {/* <div className="md:max-w-44 md:border-r md:pr-6">
                        <p className="text-end text-sm">Powering the best teams</p>
                    </div> */}
                    <div className="relative py-6 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
                            <div className="flex">
                                <img
                                    className="mx-auto w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032971/Logo_1_v7auvy.svg"
                                    alt="Nvidia Logo"
                                    height="20"
                                    width="auto" />
                            </div>

                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032971/Logo_4_paehxq.png"
                                    alt="Column Logo"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032973/Logo_2_gtjsaa.svg"
                                    alt="GitHub Logo"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756034097/4_w79npr.png"
                                    alt="Nike Logo"
                                    height="20"
                                    width="auto" />
                            </div>
                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032970/Logo_6_lm7rsx.png"
                                    alt="Lemon Squeezy Logo"
                                    height="20"
                                    width="auto" />
                            </div>
                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032971/Logo_5_v3qqvr.png"
                                    alt="Laravel Logo"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756034096/1_k0xxx0.png"
                                    alt="Lilly Logo"
                                    height="28"
                                    width="auto" />
                            </div>

                            <div className="flex">
                                <img
                                    className="mx-auto  w-fit dark:invert"
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032972/Logo_3_fckuby.svg"
                                    alt="OpenAI Logo"
                                    height="24"
                                    width="auto" />
                            </div>
                        </InfiniteSlider>

                        <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                        <div
                            className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                        <ProgressiveBlur
                            className="pointer-events-none absolute left-0 top-0 h-full w-20"
                            direction="left"
                            blurIntensity={1} />
                        <ProgressiveBlur
                            className="pointer-events-none absolute right-0 top-0 h-full w-20"
                            direction="right"
                            blurIntensity={1} />
                    </div>
                </div>
            </div>
        </section>)
    );
}
