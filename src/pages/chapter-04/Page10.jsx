function Page10() {
    return (
        <div className="min-h-screen bg-[#E8EAE5] text-black p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between border-b pb-4 text-sm">
                    <span>REWIND / 04</span>
                    <span>PAGE 10</span>
                </div>

                <p className="mt-8 text-gray-600">
                    THE CONNECTED WORLD / 1970s–1980s
                </p>

                <h1 className="text-4xl font-bold mt-4 mb-6">
                    THE PERSONAL COMPUTER ERA.
                </h1>

                <p className="mb-8 text-gray-700">
                    Computers were no longer confined to laboratories
                    and large institutions. They entered homes,
                    connected across networks, and eventually
                    became part of everyday life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div>
                       
                            <img
                             src="https://upload.wikimedia.org/wikipedia/commons/0/05/Macintosh_128k_computer%2C_January_1984%2C_by_Bernard_Gotfryd_-_%28cropped_to_remove_individual%29.jpg"
                             alt="Apple Macintosh 1984"
                               className="w-full h-80 object-cover rounded-2xl"
                            />
                       

                        <p className="text-sm text-gray-600 mt-2">
                            APPLE MACINTOSH / 1984
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-4">
                            From laboratories to everyday life.
                        </h2>

                        <p className="text-gray-700 mb-4">
                            During the 1970s and 1980s, personal
                            computers became more accessible
                            to individuals and businesses.
                        </p>

                        <p className="text-gray-700">
                            Graphical user interfaces made
                            computers easier to use through
                            icons, windows and a mouse.
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">1970s</h2>
                        <h3 className="font-semibold">Early PCs</h3>
                        <p>Personal computing began to reach individuals.</p>
                    </div>

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">1981</h2>
                        <h3 className="font-semibold">IBM PC</h3>
                        <p>Personal computers became more widely used.</p>
                    </div>

                    <div className="border-t pt-4">
                        <h2 className="text-3xl font-bold">1984</h2>
                        <h3 className="font-semibold">Macintosh</h3>
                        <p>Graphical interfaces made computing easier.</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Page10;