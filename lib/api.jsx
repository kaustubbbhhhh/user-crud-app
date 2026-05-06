const URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers(){
    const res = await fetch(URL);
    return res.json();
}

export async function getUser(id){
    const res = await fetch(`${URL}/${id}`);
    return res.json();
}

export async function deleteUser(id) {
  await fetch(`${URL}/${id}`, {
    method: "DELETE",
  });
}

export async function updateUser(id, data) {
  const res = await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}