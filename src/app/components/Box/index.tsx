import Random from "../Random";
import { useState } from "react";

type MyObject = {
  type1: number;
  type2: number;
  type3: number;
};

const Box = () => {
  const [object, setObject] = useState<MyObject>({
    type1: 0,
    type2: 0,
    type3: 0,
  });

  const [mesage, setMesage] = useState<string>("");

  const handleClick = () => {
    const n1 = Math.floor(Math.random() * 3) + 1;
    const n2 = Math.floor(Math.random() * 3) + 1;
    const n3 = Math.floor(Math.random() * 3) + 1;

    setObject({
      type1: n1,
      type2: n2,
      type3: n3,
    });

    if (n1 === n2 && n2 === n3) {
      setMesage("Parabéns você ganhou!");
      setTimeout(() => {
        setMesage("");
      }, 1000);
    }
  };

  return (
    <main className="w-[50em] h-[20em] border-2 border-white flex flex-col justify-center items-center gap-4">
      <section className="flex gap-4">
        <Random num={object.type1} />
        <Random num={object.type2} />
        <Random num={object.type3} />
      </section>
      <button
        className="border-2 border-amber-600 px-4 rounded-xl"
        onClick={handleClick}
      >
        Set
      </button>
      <h1>{mesage}</h1>
    </main>
  );
};

export default Box;
