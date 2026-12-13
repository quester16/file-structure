export async function getData() {
  const response = await fetch("http://localhost:3000/root");
  const data = await response.json();
  return data;
}

export const mapSlugs = new Map();
export const optimizeTreeData = (data) => {
  if (!data.length) return [];
  const optimizedData = [];

  data.map((_, i, arr) => {
    if (arr[i][1].type === "folder") {
      mapSlugs.set(`${arr[i][0]} - ${i}`, false);

      optimizedData.push({
        parent: arr[i][0],
        slug: `${arr[i][0]} - ${i}`,
        children: optimizeTreeData(Object.entries(arr[i][1].children)),
      });
    }
    if (arr[i][1].type === "file") {
      return optimizedData.push(arr[i][0]);
    }
  });

  return optimizedData;
};
