import { useEffect, useState } from "react";

// Digita cada linha em sequência; o cursor fica na linha atual.
export default function Typewriter({ lines, speed = 70, classNames = [] }) {
  const [count, setCount] = useState(0);
  const full = lines.join("");
  useEffect(() => {
    if (count >= full.length) return;
    const id = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(id);
  }, [count, full, speed]);

  let start = 0;
  return lines.map((line, i) => {
    const shown = line.slice(0, Math.max(0, count - start));
    const active = count >= start && (count < start + line.length || i === lines.length - 1);
    start += line.length;
    const Tag = i === 0 ? "h1" : "p";
    return (
      <Tag key={i} className={classNames[i]} aria-label={line}>
        <span aria-hidden>{shown}</span>
        {active && <span aria-hidden className="ml-1 inline-block w-[0.5ch] animate-blink bg-portal">&nbsp;</span>}
      </Tag>
    );
  });
}
