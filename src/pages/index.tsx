"use client";

import { useState } from "react";

import materialsJSON from "../recycling_data.json";
const materialsList = Object.keys(materialsJSON).sort((a, b) => a < b ? -1 : a > b ? 1 : 0);

const canGetItemFromRecycling = (item: string): boolean => {
  let canGet = false;

  for (let i = 0; i < Object.keys(materialsJSON).length - 1; i++) {
    if (Object.values(materialsJSON)[i].includes(item)) canGet = true;  
  }

  return canGet;
};

const MaterialListItem = (props: { materialName: string }) => {
  const searching: React.ReactNode[] = [];

  materialsList.forEach((material) => {
    if (materialsJSON[material].includes(props.materialName)) {
      searching.push(<li>[{materialsJSON[material].map((m) => m === props.materialName).length}] {material}</li>);

      console.log(searching[searching.length - 1].props.children[1])
    }
  });

  searching.sort((a, b) => +a.props.children[1] < +b.props.children[1] ? 1 : +a.props.children[1] > +b.props.children[1] ? -1 : 0);

  return (
    <div className="border border-black/20 p-2">
      <div>{props.materialName}</div>

      <div className="w-full my-2 h-[1px] bg-black/20" />

      <ul>
        {searching}
      </ul>
    </div>
  )
};

export default function HomePage() {
  const [materials, setMaterials] = useState<string[]>([]);

  const addNewItem = (material: string): void => {
    setMaterials((prev) => [...prev, material]);
  };

  return (
    <div>
      <select
        name="materials"
        onChange={(event) => addNewItem(event.currentTarget.value)}
        className="appearance-none px-1 mb-2 border border-black/20"
      >
        <option value="" selected disabled>Select your item</option>

        {materialsList.map((material) => {
          if(canGetItemFromRecycling(material)) {
            return <option value={material} key={`list-${material}`}>{material}</option>
          }
        })}
      </select>


      <div className="flex gap-2">
        {materials.map((materialNeeded) => <MaterialListItem materialName={materialNeeded} />)}
      </div>
    </div>
  );
}

