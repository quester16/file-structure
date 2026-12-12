import { useEffect, useState } from "react";
import { getData, mapSlugs, optimizeTreeData } from "./helper";
import "./styles.scss";

export const TreeComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    (async function () {
      const response = await getData();
      setData(Object.entries(response));
    })();
  }, []);

  const optimizedData = optimizeTreeData(data);
  const [areVisible, setAreVisible] = useState(() => mapSlugs);

  const renderElements = (item) => {
    if (!item) return <p>no data</p>;

    return item?.map((elem) => {
      return (
        <ul key={elem.slug} className="parent">
          <div
            className="parent_item"
            onClick={() => {
              setAreVisible((prev) =>
                new Map([...prev]).set(elem.slug, !prev.get(elem.slug)),
              );
            }}
          >
            <div
              style={{
                display: "inline-block",
                transform: areVisible.get(elem.slug)
                  ? "rotate(90deg)"
                  : "rotate(0deg)",
              }}
            >
              {">"}
            </div>
            {elem.parent}
          </div>
          {areVisible.get(elem.slug) &&
            elem?.children?.map((child) =>
              typeof child === "object" ? (
                renderElements([child])
              ) : (
                <li key={`${elem.parent} - ${child}`} className="child">
                  {child}
                </li>
              ),
            )}
        </ul>
      );
    });
  };

  return <div>{renderElements(optimizedData)}</div>;
};
