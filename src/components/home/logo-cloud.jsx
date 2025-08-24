import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'

export default function LogoCloud() {
    return (
        (<section className="bg-background overflow-hidden ">
            <div className="group relative m-auto max-w-7xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    {/* <div className="md:max-w-44 md:border-r md:pr-6">
                        <p className="text-end text-sm">Powering the best teams</p>
                    </div> */}
                    <div className="relative py-16 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider speedOnHover={20} speed={40} gap={100}>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-12 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032971/Logo_1_v7auvy.svg"
                                    alt="Golden Beam Pockets"
                                    height="20"
                                    width="auto" />
                            </div>

                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-14 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032971/Logo_4_paehxq.png"
                                    alt="Ur Gallery"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-16 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032973/Logo_2_gtjsaa.svg"
                                    alt="Skyville Udaipur"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-16 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756032972/Logo_3_fckuby.svg"
                                    alt="Sophia Public School"
                                    height="24"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-14 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756045594/4_gwlfhw.svg"
                                    alt="Bartender Brothers"
                                    height="20"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-14 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756045593/1_wtoafn.svg"
                                    alt="Martini Bistro"
                                    height="20"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-14 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756045594/2_nrsn1z.svg"
                                    alt="Z 27 Coffee Bar"
                                    height="16"
                                    width="auto" />
                            </div>
                            <div className="flex text-center items-center">
                                <img
                                    className="mx-auto h-14 w-fit "
                                    src="https://res.cloudinary.com/drk8b86b2/image/upload/v1756045593/3_wwprvi.svg"
                                    alt="Kyra"
                                    height="28"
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
