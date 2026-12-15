// The API keeps the photo credit in one text field, one item per line:
// "Photo: Name" / link to the source page / link to the licence (optional).
function ImageCredit({ text = "" }) {
    const [credit, source, license] = text.split("\n");

    if (!credit) return null;

    return (
        <>
            <a href={source} className="text-xs text-gray-600 underline">
                {credit}
            </a>

            {license && (
                <span className="text-xs text-gray-600">
                    {" / "}
                    <a href={license} className="underline">
                        CC BY-SA 3.0
                    </a>
                </span>
            )}
        </>
    );
}

export default ImageCredit;
