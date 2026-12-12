export async function getData() {
  const response = await fetch("http://localhost:3000/root");
  const data = await response.json();
  return data;
}
