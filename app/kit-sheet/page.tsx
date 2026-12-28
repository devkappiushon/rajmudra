import { Label, scenes, type Ground, type Scene } from "@/components/kit/label";
const G: Ground[] = ["marigold", "teal", "sky", "indigo", "cream", "magenta", "orange"];
export default function Sheet() {
  return <div className="grid grid-cols-7 gap-3 p-4">{(Object.keys(scenes) as Scene[]).map((s, i) => <Label key={s} scene={s} name={s} ground={G[i % 7]} />)}</div>;
}
