// Small line icons for the service page cards.
const paths = {
  repeat: 'M4 9h9a4 4 0 0 1 0 8H7M7 13l-3 4 3 4M20 5h-9',
  spark: 'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  pen: 'M4 20l1-5L16 4l4 4L9 19l-5 1ZM13 7l4 4',
  frames: 'M3 5h8v6H3ZM13 5h8v6h-8ZM3 13h8v6H3ZM13 13h8v6h-8Z',
  layers: 'M12 3l9 5-9 5-9-5 9-5ZM3 13l9 5 9-5',
  sound: 'M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4',
  export: 'M12 15V3M8 7l4-4 4 4M4 14v6h16v-6',
};

export default function Icon({ name }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-redBright/30 bg-redBright/10 text-redBright">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d={paths[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
