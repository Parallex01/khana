export default function IngredientLayer({ name, color = "#d10d14" }: { name: string; color?: string }) { return <div className="bowl-layer" style={{ backgroundColor: color }}>{name}</div>; }
