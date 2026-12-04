type selectorprops = {
  id: string;
  func: () => void;
  isActive: boolean|null
};
export default function selector({ id, func,isActive}: selectorprops) {
  return (
    <button id={id} onClick={func}
      style={{
      backgroundImage:isActive? "url('/public/squalo.jpg')":"linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),url('/public/squalo.jpg')",
      width: "150px",
      height:"225px",
      backgroundSize: "cover",
      backgroundPosition: "center",
      cursor:"pointer",
    }}>
      <span
        style={{
          fontSize:"2em",
          color: "white",
          fontWeight: "bold",
          display:"inline-block",
          transform:"rotate(-25deg)",
        }}>

        {id}

      </span>
    </button>
  );
}
