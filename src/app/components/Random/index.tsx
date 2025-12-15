type RamdomProps = {
  num: number;
};

const Random = ({ num }: RamdomProps) => {
  return (
    <div className="border-2 border-amber-300 w-[7em] h-[5em] flex justify-center items-center">
      <p>{num}</p>
    </div>
  );
};

export default Random;
