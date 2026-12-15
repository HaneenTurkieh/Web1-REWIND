// Shows a real archive image with its caption and credit.
// While src is empty it shows a placeholder box,
// so no fake image is ever shown as a real one.
function ImageSlot({ src = "", alt, caption, credit, hint }) {
  return (
    <figure className="w-full">
      {src ? (
        <img src={src} alt={alt} className="w-full max-h-[32rem] object-cover object-top rounded-lg" />
      ) : (
        <div className="w-full h-64 rounded-lg border-2 border-dashed border-line flex items-center justify-center text-center p-4 font-label text-xs text-mist">
          IMAGE TO ADD: {hint}
        </div>
      )}
      <figcaption className="mt-2 font-label text-xs text-mist">
        {caption} {credit && <span>Credit: {credit}</span>}
      </figcaption>
    </figure>
  );
}

export default ImageSlot;
