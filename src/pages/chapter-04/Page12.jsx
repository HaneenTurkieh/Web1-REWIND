import ChapterCards from "./components/ChapterCards.jsx";

function Page12() {
    return (
        <div className="min-h-screen bg-[#E8EAE5] text-black p-4 md:p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between border-b pb-4 text-sm">
                    <span>REWIND / 04</span>
                    <span>PAGE 12</span>
                </div>

                <p className="mt-8 text-gray-600">
                    THE CONNECTED WORLD / MOBILE ERA
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                    THE WORLD IN YOUR POCKET.
                </h1>

                <p className="mb-8 text-gray-700">
                    Computing became portable and connected,
                    changing how people communicate, work,
                    learn and access information.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                    <div>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/d/dc/IPhone.jpg"
                            alt="Original iPhone 2007"
                            className="w-full h-56 md:h-80 object-contain bg-[#D2D6D7] rounded-2xl"
                        />

                        <p className="text-sm text-gray-600 mt-2">
                            ORIGINAL IPHONE / 2007
                        </p>

                        <a
                            href="https://commons.wikimedia.org/wiki/File:IPhone.jpg"
                            className="text-xs text-gray-600 underline"
                        >
                            Photo: Aido2002
                        </a>

                        <span className="text-xs text-gray-600">
                            {" / "}
                            <a
                                href="https://creativecommons.org/licenses/by-sa/3.0/"
                                className="underline"
                            >
                                CC BY-SA 3.0
                            </a>
                        </span>
                    </div>

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            Computing Goes Mobile
                        </h2>

                        <p className="text-gray-700 mb-4">
                            Early smartphones combined mobile
                            communication with computing features.
                        </p>

                        <p className="text-gray-700 mb-4">
                            In January 2007, Apple introduced
                            the original iPhone, helping popularize
                            touchscreen smartphones.
                        </p>

                        <p className="text-gray-700">
                            Mobile apps changed everyday activities,
                            including education, shopping,
                            communication and entertainment.
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">1994</h2>
                        <h3 className="font-semibold">IBM Simon</h3>
                        <p>An early smartphone with computing features.</p>
                    </div>

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">2007</h2>
                        <h3 className="font-semibold">iPhone</h3>
                        <p>Touchscreen mobile computing became more popular.</p>
                    </div>

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">2008</h2>
                        <h3 className="font-semibold">App Store</h3>
                        <p>Mobile apps became easier to access and download.</p>
                    </div>

                </div>

                <ChapterCards />

                <div className="bg-black text-white rounded-2xl p-5 md:p-8 mt-10">

                    <p className="text-sm text-gray-400 mb-3">
                        THE NEXT CHAPTER
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                        THE WORLD WAS CONNECTED.
                    </h2>

                    <p>
                        The world was connected. Data was growing.
                        Computing had reached nearly every aspect
                        of life. The next challenge was teaching
                        machines to recognize patterns, generate
                        content, and assist with increasingly
                        complex tasks.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Page12;