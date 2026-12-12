import { useEffect, useState } from "react";
import { getData } from "./getData";

const getElement = (elem) => {
  const result = [];

  elem.map((_, i, arr) => {
    if (arr[i][1].type === "folder") {
      result.push({
        parent: arr[i][0],
        children: getElement(Object.entries(arr[i][1].children)),
      });
    }

    if (arr[i][1].type === "file") {
      return result.push(arr[i][0]);
    }
  });

  return result;
};

export const TreeComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    (async function () {
      const response = await getData();
      setData(Array.isArray(response) ? response : Object.entries(response));
    })();
  }, []);

  console.log(getElement(data));

  const renderParents = (item) => {
    return item.map();
  };

  return (
    <div>
      {getElement(data).map((item) => {
        return (
          <ul key={item.parent}>
            <div>{item.parent}</div>

            {item.children.map((item) => {
              return item.parent ? (
                <ul key={item.parent}>
                  <div>{item.parent}</div>

                  {item.children.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <li key={item}>{item}</li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
};
