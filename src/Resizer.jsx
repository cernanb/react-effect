import { useEffect, useState } from "react";

function Resizer() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      console.log("removing event listener");
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return <div>You can resize me any way you want</div>;
}

export default Resizer;
