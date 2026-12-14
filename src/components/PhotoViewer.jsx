import { useLayoutEffect, useRef } from 'react'

// Full-screen photo. <dialog> keeps the keyboard inside, closes on Esc and returns focus to the photo.
export default function PhotoViewer({ photos, index, onChange, onClose }) {
  const dialog = useRef(null)
  const photo = photos[index]
  const move = (by) => onChange((index + by + photos.length) % photos.length)

  // A layout effect closes the dialog before it leaves the page, so focus returns to the photo
  useLayoutEffect(() => {
    const box = dialog.current
    box.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      box.close()
    }
  }, [])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  return (
    <dialog ref={dialog} aria-label="Photo viewer" onClose={() => { if (!dialog.current?.open) onClose() }} onKeyDown={onKeyDown} className="viewer">
      <div className="flex items-center justify-between gap-4">
        <p>{index + 1} of {photos.length}</p>
        <button type="button" onClick={onClose} className="btn cursor-pointer bg-sun text-ink hover:bg-paper">Close</button>
      </div>
      {/* Clicking the dark space around the photo also closes it */}
      <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
        {photo.src
          ? <img key={photo.src} src={photo.src} alt={photo.text} className="max-h-full max-w-full rounded-lg object-contain" />
          : <div className="grid aspect-[3/2] max-h-full w-full max-w-4xl place-content-center rounded-lg bg-mist p-6 text-center text-ink"><b>Placeholder photo</b></div>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-lg font-semibold">{photo.text}</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => move(-1)} className="btn cursor-pointer bg-paper/15 hover:bg-paper hover:text-ink">Previous</button>
          <button type="button" onClick={() => move(1)} className="btn cursor-pointer bg-paper/15 hover:bg-paper hover:text-ink">Next</button>
        </div>
      </div>
    </dialog>
  )
}
