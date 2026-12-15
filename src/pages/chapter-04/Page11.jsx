function Page11() {
    return (
        <div className="min-h-screen bg-[#E8EAE5] text-black p-4 md:p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between border-b pb-4 text-sm">
                    <span>REWIND / 04</span>
                    <span>PAGE 11</span>
                </div>

                <p className="mt-8 text-gray-600">
                    THE CONNECTED WORLD / 1969–1990s
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                    A WORLD CONNECTED.
                </h1>

                <p className="mb-8 text-gray-700">
                    Connecting computers changed the way people
                    communicated and shared information around
                    the world.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                    <div>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/d/d1/First_Web_Server.jpg"
                            alt="The first web server at CERN"
                            className="w-full h-56 md:h-80 object-cover rounded-2xl"
                        />

                        <p className="text-sm text-gray-600 mt-2">
                            THE FIRST WEB SERVER / CERN
                        </p>

                        <a
                            href="https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg"
                            className="text-xs text-gray-600 underline"
                        >
                            Photo: Coolcaesar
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
                            The Birth of the Web
                        </h2>

                        <p className="text-gray-700 mb-4">
                            ARPANET began in 1969 as an early
                            computer network that helped shape
                            the modern Internet.
                        </p>

                        <p className="text-gray-700 mb-4">
                            In 1989, Tim Berners-Lee invented
                            the World Wide Web at CERN.
                        </p>

                        <p className="text-gray-700">
                            The Web allowed people to access
                            information through linked pages.
                        </p>
                    </div>

                </div>

                <h2 className="text-xl md:text-2xl font-bold mt-10 mb-4">
                    Internet vs World Wide Web
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-[#D2D6D7] p-4 md:p-6 rounded-xl">

                        <h3 className="text-xl font-bold mb-2">
                            INTERNET
                        </h3>

                        <p>
                            A global network that connects
                            computers and allows them to
                            exchange data.
                        </p>

                    </div>

                    <div className="bg-black text-white p-4 md:p-6 rounded-xl">

                        <h3 className="text-xl font-bold mb-2">
                            WORLD WIDE WEB
                        </h3>

                        <p>
                            A system of linked web pages
                            accessed through the Internet
                            using a web browser.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Page11;