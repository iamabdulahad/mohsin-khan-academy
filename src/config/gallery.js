// PLACEHOLDERS: every photo with `src: null` shows a marked empty frame.
// Put the files in /public/photos/gallery and write the path here, e.g. '/photos/gallery/class-1.webp'
//
// text   what the photo shows. It is the caption in the viewer and is read out by screen readers.
// shape  'big', 'wide', 'tall' or 'small'. These are the spaces in the layout; photos are cropped to fit,
//        and the viewer always shows the whole photo.
const frame = (shape, text) => ({ src: null, shape, text })

export const albums = [
  {
    title: 'In the classroom',
    photos: [
      frame('big', 'A full class in session'),
      frame('wide', 'A student speaking in front of the class'),
      frame('small', 'Students practising in pairs'),
      frame('small', 'Mohsin Khan at the board'),
    ],
  },
  {
    title: 'Students',
    photos: [
      frame('tall', 'A student on stage'),
      frame('wide', 'A group photo of a batch'),
      frame('tall', 'A student with a certificate'),
      frame('small', 'Students after class'),
      frame('small', 'A student taking notes'),
    ],
  },
  {
    title: 'Workshops and events',
    photos: [
      frame('wide', 'The audience at a workshop'),
      frame('big', 'Opening day at the academy'),
      frame('small', 'Mohsin Khan speaking at an event'),
      frame('small', 'The academy from outside'),
    ],
  },
]
