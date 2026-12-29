import TasteShape from './TasteShape.jsx';

const QUIET = { spicy: 0, sweet: 0, salty: 0, sour: 0 };

// Used for empty pages and errors. Put a button or link inside as the next step.
export default function Message({ title, text, children }) {
  return (
    <div role="alert" className="flex flex-col items-center py-20 text-center">
      <TasteShape tastes={QUIET} label="" className="size-40" />
      <h2 className="text-3xl font-bold">{title}</h2>
      {text && <p className="mt-3 max-w-md text-muted">{text}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
